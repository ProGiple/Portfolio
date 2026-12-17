import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./IntroSplash.module.scss";

const bootLines = [
    "$ ./boot_portfolio.sh --user=ProGiple",
    "[OK] Core stack: Java 21 · React · C++20 / Qt6",
    "[OK] Indexed 35+ repositories & closed commercial modules",
    "[READY] Session initialized. Welcome."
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
    const [step, setStep] = useState(0);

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

        const timers = [
            setTimeout(() => setStep(1), 280),
            setTimeout(() => setStep(2), 680),
            setTimeout(() => setStep(3), 1080),
            setTimeout(() => setStep(4), 1480),
            setTimeout(() => dismiss(), 2350),
        ];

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

    const progress = Math.min(100, step * 25);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className={styles.overlay}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.03 }}
                    transition={{ duration: 0.42, ease: "easeInOut" }}
                    onClick={dismiss}
                >
                    <motion.div
                        className={styles.terminal}
                        initial={{ opacity: 0, y: 18, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.32, ease: "easeOut" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className={styles.terminalBar}>
                            <div className={styles.dots}>
                                <span />
                                <span />
                                <span />
                            </div>
                            <span className={styles.terminalTitle}>progiple@cachyos — zsh</span>
                        </div>

                        <div className={styles.terminalBody}>
                            {bootLines.slice(0, step).map((line, i) => (
                                <motion.div
                                    key={line}
                                    className={`${styles.line} ${i === 0 ? styles.cmd : ""} ${i === bootLines.length - 1 ? styles.ready : ""}`}
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.18 }}
                                >
                                    {line}
                                </motion.div>
                            ))}

                            <div className={styles.progressWrap}>
                                <div className={styles.progressTrack}>
                                    <div className={styles.progressFill} style={{ width: `${progress}%` }} />
                                </div>
                                <span className={styles.progressPct}>{progress}%</span>
                            </div>

                            <motion.div
                                className={styles.brandReveal}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: step >= 4 ? 1 : 0.2 }}
                                transition={{ duration: 0.3 }}
                            >
                                ProGiple
                            </motion.div>
                        </div>

                        <div className={styles.skipHint} onClick={dismiss}>
                            Click anywhere or press ESC to skip
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
