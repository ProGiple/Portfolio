import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { myStacks, projects } from "@data/data.js";
import styles from "./IntroSplash.module.scss";

const LOGIN_CMD = "sudo systemctl isolate portfolio.target --auth=gpg-key --mount=/home/progiple/portfolio";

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
    const [typedLength, setTypedLength] = useState(0);
    const [lineCount, setLineCount] = useState(0);
    const [phase, setPhase] = useState("tty"); // "tty" | "hex"
    const consoleRef = useRef(null);

    const ttyLines = useMemo(() => {
        const projectList = Object.values(projects);
        const totalProjects = projectList.length;
        const closedCount = projectList.filter((p) => p.closed).length;
        const openCount = totalProjects - closedCount;
        const totalStacks = myStacks.length;
        const mainStacks = myStacks.filter((s) => s.isMain).length;
        const activeStacks = myStacks.filter((s) => s.inActiveLearning).length;

        return [
            { text: "[    0.000000] Linux version 6.12.8-cachyos (gcc (GCC) 14.2.1)", type: "kernel" },
            { text: "[    0.142810] ACPI: PCI Root Bridge [PCI0] (domain 0000 [bus 00-ff])", type: "kernel" },
            { text: "[    0.319402] nvme0n1: p1 p2 (Btrfs/EXT4 root)", type: "kernel" },
            { text: "[  OK  ] Mounted /dev/nvme0n1p2 on /", type: "ok" },
            { text: "[  OK  ] Mounted /home/progiple/WebstormProjects/portfolio/dist", type: "ok" },
            { text: "[  OK  ] Started systemd-udevd.service - Rule-based Manager for Device Events.", type: "ok" },
            { text: "[  OK  ] Started NetworkManager.service - Network Manager.", type: "ok" },
            { text: "[  OK  ] Started Wayland Compositor (niri.service).", type: "ok" },
            { text: "[  OK  ] Started Java 21 Runtime, Spring Boot & C++20/Qt6 toolchains.", type: "ok" },
            { text: `[  OK  ] Loaded tech stack registry: ${totalStacks} stacks (${mainStacks} pinned core, ${activeStacks} active).`, type: "ok" },
            { text: `[  OK  ] Indexed project catalog: ${totalProjects} modules (${openCount} open-source, ${closedCount} closed commercial).`, type: "ok" },
            { text: "[  OK  ] Verified GPG key: ProGiple <ghosthostgtop@gmail.com>.", type: "ok" },
            { text: "", type: "blank" },
            { text: "CachyOS Linux 6.12.8-cachyos (tty1)", type: "info" },
            { text: "cachyos login: progiple", type: "login" },
            { text: "Last login: tty1 - Authentication succeeded. Handing off to graphical session...", type: "success" },
        ];
    }, []);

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
        const charDelay = 12;
        for (let c = 1; c <= LOGIN_CMD.length; c++) {
            timers.push(setTimeout(() => {
                setTypedLength(c);
            }, c * charDelay));
        }

        const cmdDoneAt = LOGIN_CMD.length * charDelay + 180;

        ttyLines.forEach((_, idx) => {
            const delay = cmdDoneAt + (idx < 12 ? 75 * idx : 75 * 12 + 170 * (idx - 11));
            timers.push(setTimeout(() => {
                setLineCount(idx + 1);
            }, delay));
        });

        const hexStart = cmdDoneAt + 75 * 12 + 170 * (ttyLines.length - 11) + 420;
        timers.push(setTimeout(() => setPhase("hex"), hexStart));
        timers.push(setTimeout(() => dismiss(), hexStart + 2100));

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
    }, [visible, ttyLines]);

    useEffect(() => {
        if (consoleRef.current) {
            consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
        }
    }, [lineCount, typedLength]);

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
                                transition={{ duration: 0.25 }}
                            >
                                <div className={styles.promptLine}>
                                    <span className={styles.promptUser}>progiple@cachyos</span>
                                    <span className={styles.promptSep}>:</span>
                                    <span className={styles.promptDir}>~</span>
                                    <span className={styles.promptSep}>$ </span>
                                    <span className={styles.promptCmd}>{LOGIN_CMD.slice(0, typedLength)}</span>
                                    {lineCount === 0 && <span className={styles.ttyCursor}>_</span>}
                                </div>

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
                                {lineCount > 0 && <span className={styles.ttyCursor}>_</span>}
                            </motion.div>
                        ) : (
                            <motion.div
                                key="hex"
                                className={styles.hexStage}
                                initial={{ opacity: 0, scale: 0.78 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.18 }}
                                transition={{ duration: 0.35, ease: "easeOut" }}
                            >
                                <div className={styles.hexScene}>
                                    <div className={styles.hexPrism}>
                                        <div className={`${styles.hexCap} ${styles.capFront}`} />
                                        <div className={`${styles.hexCap} ${styles.capBack}`} />
                                        {[0, 1, 2, 3, 4, 5].map((side) => (
                                            <div key={side} className={`${styles.hexSide} ${styles[`side${side}`]}`} />
                                        ))}
                                        <div className={styles.hexCore}>P</div>
                                    </div>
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
