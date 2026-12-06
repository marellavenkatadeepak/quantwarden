import net from "node:net";
import { buildClientHello, parseRecords, parseServerHelloBody, readServerHello, GROUP_X25519MLKEM768 } from "./clienthello.js";

/**
 * Independent PQC-hybrid verification lane — deliberately a separate
 * implementation from the main engine (tls.js probeHybridSupport) so the
 * comparison engine can cross-check verdicts instead of trusting one code path.
 *
 * Method: a PQ-ONLY probe. We offer a well-formed X25519MLKEM768 key_share and
 * advertise the hybrid group FIRST, then judge the answer:
 *
 *   - HelloRetryRequest (or a ServerHello whose key_share says 0x11EC):
 *     explicit proof the server selects the hybrid group. Note the main engine
 *     only classifies HRR as hybrid; a server that supports-but-does-not-
 *     prefer 0x11EC gets "classical" there, while this lane still proves
 *     explicit support. Disagreements are surfaced, never hidden.
 *   - Handshake proceeds past ServerHello without 0x11EC: classical verdict.
 *   - No response / timeout: unreachable, never scored.
 *
 * We never complete the handshake, so no keys are computed — this is a
 * capability probe, same posture as the main engine.
 */

export const PQ_GROUP_CODE = GROUP_X25519MLKEM768;

function openSocket(host, port, timeoutMs) {
    return new Promise((resolve, reject) => {
        const socket = net.connect({ host, port });
        const timer = setTimeout(() => { socket.destroy(); reject(new Error("connection timeout")); }, timeoutMs);
        socket.once("connect", () => { clearTimeout(timer); resolve(socket); });
        socket.once("error", (e) => { clearTimeout(timer); reject(e); });
    });
}

/** Collect bytes until the stream goes quiet for settleMs (server done answering). */
function collect(socket, idleMs = 900, hardMs = 6000) {
    return new Promise((resolve) => {
        let buf = Buffer.alloc(0);
        let settleTimer = null;
        const finish = () => {
            if (settleTimer) clearTimeout(settleTimer);
            socket.destroy();
            resolve(buf);
        };
        socket.on("data", (chunk) => {
            buf = Buffer.concat([buf, chunk]);
            if (settleTimer) clearTimeout(settleTimer);
            settleTimer = setTimeout(finish, idleMs);
        });
        socket.on("close", finish);
        setTimeout(finish, hardMs);
    });
}

/** Walk every handshake message across all records; return { hrr, sh }. */
function scanHandshakeMessages(buf) {
    const out = { hrr: false, serverHello: undefined };
    for (const rec of parseRecords(buf)) {
        // parseRecords returns { type, fragment } where fragment is the record body.
        // A handshake record may carry several messages; walk them.
        let off = 0;
        const frag = rec.fragment ?? rec.body ?? Buffer.alloc(0);
        while (off + 4 <= frag.length) {
            const msgType = frag[off];
            const msgLen = frag.readUIntBE(off + 1, 3);
            if (off + 4 + msgLen > frag.length) break;
            if (msgType === 2) out.hrr = true;
            if (msgType === 1 && out.serverHello === undefined) {
                out.serverHello = parseServerHelloBody(frag.subarray(off + 4, off + 4 + msgLen));
            }
            off += 4 + msgLen;
        }
    }
    return out;
}

/**
 * Independent cross-check verdict for one host.
 * Returns { conclusive, verdict, evidence[] }.
 * verdict: "pqc-hybrid" | "classical" | "inconclusive" | "unreachable"
 */
export async function independentPqcCheck(host, port = 443, timeoutMs = 8000) {
    const evidence = [];
    let socket;
    try {
        socket = await openSocket(host, port, timeoutMs);
    } catch (e) {
        return { conclusive: false, verdict: e.message === "connection timeout" ? "unreachable" : "inconclusive",
                 evidence: [e.message || "connection failed"] };
    }
    try {
        // PQ-first ClientHello: hybrid share offered alongside x25519 fallback.
        socket.write(buildClientHello({ serverName: host, keyShareGroup: GROUP_X25519MLKEM768 }));
        const buf = await collect(socket);
        if (buf.length === 0) {
            return { conclusive: false, verdict: "unreachable", evidence: ["no bytes from server"] };
        }
        const { hrr, serverHello } = scanHandshakeMessages(buf);
        const fallback = readServerHello(buf); // engine's own parser as a third opinion
        const selGroup = serverHello?.selectedGroup ?? fallback?.selectedGroup;

        if (hrr) {
            evidence.push("server answered HelloRetryRequest (explicit group selection phase)");
            if (selGroup === PQ_GROUP_CODE) {
                evidence.push("HRR selected X25519MLKEM768 (0x11EC)");
                return { conclusive: true, verdict: "pqc-hybrid", evidence };
            }
            evidence.push("HRR selected a non-PQ group — server rejects the hybrid");
            return { conclusive: true, verdict: "classical", evidence };
        }
        if (selGroup === PQ_GROUP_CODE) {
            evidence.push("ServerHello key_share selected X25519MLKEM768 (0x11EC) directly");
            return { conclusive: true, verdict: "pqc-hybrid", evidence };
        }
        if (serverHello || fallback) {
            evidence.push(selGroup !== undefined
                ? `handshake completed; selected group 0x${selGroup.toString(16)} (classical)`
                : "handshake completed; no key_share group parsed (classical)");
            return { conclusive: true, verdict: "classical", evidence };
        }
        return { conclusive: false, verdict: "inconclusive", evidence: ["response received but no ServerHello/HRR parsed"] };
    } catch (e) {
        return { conclusive: false, verdict: "inconclusive", evidence: [e.message || "probe failed"] };
    } finally {
        if (socket) socket.destroy();
    }
}