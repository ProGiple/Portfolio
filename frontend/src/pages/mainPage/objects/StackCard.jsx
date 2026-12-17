import styles from '@pages/mainPage/MainPage.module.scss'
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function StackCard({ stackCompound }) {
    const { stack, startYear, level, inActiveLearning, isMain } = stackCompound;
    const [showExtras, setShowExtras] = useState(0);
    const [imgFailed, setImgFailed] = useState(false);

    const timerRef = useRef(null);
    const secondaryTimerRef = useRef(null);

    useEffect(() => {
        return () => {
            clearTimeout(timerRef.current);
            clearTimeout(secondaryTimerRef.current);
        };
    }, []);

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
            }
        }
    }

    const handleHoverEvent = () => {
        clearTimeout(timerRef.current);
        clearTimeout(secondaryTimerRef.current);
        timerRef.current = setTimeout(() => {
            setShowExtras(1);

            secondaryTimerRef.current = setTimeout(() => {
                setShowExtras(2);
            }, 600);
        }, 800);
    }

    const handleLeaveEvent = () => {
        clearTimeout(timerRef.current);
        clearTimeout(secondaryTimerRef.current);
        setShowExtras(0);
    }

    const variant = stack.svgVariant || 'original';
    const iconUrl = `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${stack.svgPath}/${stack.svgPath}-${variant}.svg`;

    return (
        <motion.div variants={cardVariants} className={styles.cardWrapper}>
            <div
                className={styles.stackCard}
                onMouseEnter={() => handleHoverEvent()}
                onMouseLeave={() => handleLeaveEvent()}>
                <div className={styles.indicators}>
                    {isMain ? <img className={styles.pushpin} src={`/stack/pushpin.svg`} alt="Main stack" title="Main stack" /> : '' }
                    {inActiveLearning ? <div className={styles.learningCircle} title="Actively using / learning" /> : '' }
                </div>
                
                {stack.name}
                {!imgFailed && (
                    <img
                        src={iconUrl}
                        alt={stack.name}
                        onError={(e) => {
                            if (variant === 'original' && !e.currentTarget.dataset.fallback) {
                                e.currentTarget.dataset.fallback = '1';
                                e.currentTarget.src = `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${stack.svgPath}/${stack.svgPath}-plain.svg`;
                            } else {
                                setImgFailed(true);
                            }
                        }}
                    />
                )}
            </div>
            <div className={`${styles.lineBox}`}>
                <div className={`${styles.firstLine} ${styles.extraLine} ${showExtras >= 1 ? styles.visible : ''}`}>
                    Level: <span>{level.display}</span>
                </div>
                <div className={`${styles.secondLine} ${styles.extraLine} ${showExtras >= 2 ? styles.visible : ''}`}>
                    Learning Start Year: <span>{startYear}</span>
                </div>
            </div>
        </motion.div>
    )
}
