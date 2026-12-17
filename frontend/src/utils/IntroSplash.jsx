import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./IntroSplash.module.scss";

const ttyLines = [
    { text: "[    0.000000] Linux version 6.12.8-cachyos (gcc (GCC) 14.2.1)", type: "kernel" },
    { text: "[    0.142810] ACPI: PCI Root Bridge [PCI0] (domain 0000 [bus 00-ff])", type: "kernel" },
    { text: "[    0.319402] nvme0n1: p1 p2", type: "kernel" },
    { text: "[    0.584110] EXT4-fs (nvme0n1p2): mounted filesystem with ordered data mode", type: "kernel" },
    { text: "[  OK  ] Mounted /dev/nvme0n1p2 on /", type: "ok" },
    { text: "[  OK  ] Started systemd-udevd.service - Rule-based Manager for Device Events.", type: "ok" },
    { text: "[  OK  ] Reached target Local File Systems.", type: "ok" },
    { text: "[  OK  ] Started NetworkManager.service - Network Manager.", type: "ok" },
    { text: "[  OK  ] Started Wayland Compositor (niri.service).", type: "ok" },
    { text: "[  OK  ] Started Java 21 Runtime & Spring Backend Services.", type: "ok" },
    { text: "[  OK  ] Indexed /home/progiple/projects (47 modules loaded).", type: "ok" },
    { text: "", type: "blank" },
    { text: "CachyOS Linux 6.12.8-cachyos (tty1)", type: "info" },
    { text: "cachyos login: progiple", type: "login" },
    { text: "Password: ********", type: "login" },
    { text: "Last login: tty1 - Authentication succeeded. Starting graphical session...", type: "success" },
];

export default function IntroSplash() {
    const [visible, setVisible] = useState(() => {
        try {
            const seen = sessionStorage.getItem("portfolio_intro_seen");
            const isMain = window.location.pathname === "/" || window.location.pathname === "/main" || window.location.pathname === "/home";
            return !seen && isMain;
        } catch {
            return false;
        }
    });
    const [lineCount, setLineCount] = useState(0);
    const [phase, setPhase] = useState("tty"); // "tty" | "hex"
    const consoleRef = useRef(null);

    const dismiss = () => {
        try {
            sessionStorage.setItem("portfolio_intro_seen", "true");
        } catch {
            // ignore storage errors
        }
        setVisible(false);
    };

    useEffect(() => {
        if (!visible) return;

        const timers = [];
        ttyLines.forEach((_, idx) => {
            const delay = idx < 11 ? 85 * idx : 85 * 11 + 190 * (idx - 10);
            timers.push(setTimeout(() => {
                setLineCount(idx + 1);
            }, delay));
        });

        const hexStart = 85 * 11 + 190 * (ttyLines.length - 10) + 450;
        timers.push(setTimeout(() => setPhase("hex"), hexStart));
        timers.push(setTimeout(() => dismiss(), hexStart + 2050));

        const onKeyDown = (e) => {
            if (e.key === "Escape") {
                dismiss();
            }
        };
        window.addEventListener("keydown", onKeyDown);

        return () => {
            timers.forEach(clearTimeout);
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [visible]);

    useEffect(() => {
        if (consoleRef.current) {
            consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
        }
    }, [lineCount]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className={styles.overlay}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.04 }}
                    transition={{ duration: 0.55, ease: "easeInOut" }}
                    onClick={dismiss}
                >
                    <AnimatePresence mode="wait">
                        {phase === "tty" ? (
                            <motion.div
                                key="tty"
                                ref={consoleRef}
                                className={styles.ttyConsole}
                                initial={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.28 }}
                            >
                                {ttyLines.slice(0, lineCount).map((line, i) => {
                                    if (line.type === "blank") {
                                        return <div key={i} className={styles.blankLine} />;
                                    }
                                    if (line.type === "ok") {
                                        return (
                                            <div key={i} className={styles.ttyLine}>
                                                <span className={styles.okBracket}>[</span>
                                                <span className={styles.okText}>  OK  </span>
                                                <span className={styles.okBracket}>]</span>
                                                <span>{line.text.slice(8)}</span>
                                            </div>
                                        );
                                    }
                                    return (
                                        <div key={i} className={`${styles.ttyLine} ${styles[line.type] || ""}`}>
                                            {line.text}
                                        </div>
                                    );
                                })}
                                <span className={styles.ttyCursor}>_</span>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="hex"
                                className={styles.hexStage}
                                initial={{ opacity: 0, scale: 0.82 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.15 }}
                                transition={{ duration: 0.35, ease: "easeOut" }}
                            >
                                <div className={styles.hexWrapper}>
                                    <svg className={styles.hexOuter} viewBox="0 0 120 120" aria-hidden="true">
                                        <polygon
                                            points="60,6 108,33 108,87 60,114 12,87 12,33"
                                            fill="none"
                                            strokeWidth="2.5"
                                        />
                                    </svg>
                                    <svg className={styles.hexInner} viewBox="0 0 120 120" aria-hidden="true">
                                        <polygon
                                            points="60,22 93,41 93,79 60,98 27,79 27,41"
                                            fill="none"
                                            strokeWidth="2"
                                        />
                                    </svg>
                                    <span className={styles.hexCore}>P</span>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className={styles.skipHint}>Click anywhere or press ESC to skip</div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
