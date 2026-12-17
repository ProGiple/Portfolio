import { myStacks } from "@data/data.js";
import styles from '@pages/mainPage/MainPage.module.scss'
import StackCard from "@pages/mainPage/objects/StackCard.jsx";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

export default function MyStacksBox() {
    const [containerAnimated] = useState(() => {
        try {
            const value = sessionStorage.getItem("stack_container_is_animated");
            return value ? Boolean(JSON.parse(value)) : false;
        } catch {
            return false;
        }
    });

    useEffect(() => {
        try {
            sessionStorage.setItem("stack_container_is_animated", "true");
        } catch {
            // ignore storage errors
        }
    }, []);

    const sortedStacks = useMemo(() => {
        return [...myStacks].sort((a, b) => {
            if (a.isMain !== b.isMain) return a.isMain ? -1 : 1;
            if (a.inActiveLearning !== b.inActiveLearning) return a.inActiveLearning ? -1 : 1;
            return b.level.priority - a.level.priority;
        });
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08,
            }
        },
    }

    return (
        <>
            <div className={styles.stackLegend}>
                <span className={styles.legendItem}>
                    <img src="/stack/pushpin.svg" alt="Main stack" className={styles.legendPin} />
                    <span>Main stack</span>
                </span>
                <span className={styles.legendItem}>
                    <span className={styles.legendDot} />
                    <span>Active / learning</span>
                </span>
                <span className={styles.legendItem}>
                    <span className={styles.legendPlain} />
                    <span>Paused / legacy</span>
                </span>
            </div>
            <motion.div variants={containerVariants} initial={containerAnimated ? false : "hidden"} animate="visible" className={styles.stacks}>
                {
                    sortedStacks.map((stack) => <StackCard key={stack.stack.name} stackCompound={stack} />)
                }
            </motion.div>
        </>
    )
}
