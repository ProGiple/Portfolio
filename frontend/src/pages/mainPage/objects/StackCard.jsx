import styles from '@pages/mainPage/MainPage.module.scss'
import {useEffect, useRef, useState} from "react";
import { motion } from "framer-motion";

export default ({ stackCompound }) => {
    const { stack, startYear, level, inActiveLearning, isMain } = stackCompound;
    const [showExtras, setShowExtras] = useState(0);

    const timerRef = useRef(null);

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
        timerRef.current = setTimeout(() => {
            setShowExtras(1);

            timerRef.current = setTimeout(() => {
                setShowExtras(2);
            }, 600)
        }, 800);
    }

    const handleLeaveEvent = () => {
        clearTimeout(timerRef.current);
        setShowExtras(0);
    }

    return (
        <motion.div variants={cardVariants} className={styles.cardWrapper}>
            <div
                className={styles.stackCard}
                onMouseEnter={() => handleHoverEvent()}
                onMouseLeave={() => handleLeaveEvent()}>
                <div className={styles.indicators}>
                    {isMain ? <img className={styles.pushpin} src={`/stack/pushpin.svg`} alt="Pushpin"/> : '' }
                    {inActiveLearning ? <div className={styles.learningCircle} /> : '' }
                </div>
                
                {stack.name}
                <img
                    src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${stack.svgPath}/${stack.svgPath}-original.svg`}
                    alt={`${stack.name}`}
                />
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