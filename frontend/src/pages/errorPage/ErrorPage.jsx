import styles from "./ErrorPage.module.scss"
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';

export default function ErrorPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const path = location.pathname;
    
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.25,
                delayChildren: 0.15
            }
        }
    };

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: 'spring', stiffness: 100, damping: 15 }
        }
    };

    const floatingVariants = {
        animate: {
            y: [0, -15, 0],
            transition: {
                duration: 4,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut"
            }
        }
    };

    return (
        <motion.div
            className={styles.notFoundContainer}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
                <motion.div
                    className={styles.errorNumbers}
                    variants={floatingVariants}
                    animate="animate"
                    whileHover={{ scale: 1.05, rotate: [0, -1, 1, 0] }}
                >
                    <span className={styles.digit}>4</span>
                    <motion.span
                        className={styles.digitZero}
                        animate={{ rotate: [20, -20, 20] }}
                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    >
                        0
                    </motion.span>
                    <span className={styles.digit}>4</span>
                </motion.div>
    
                <motion.h1 variants={itemVariants} className={styles.title}>
                    Oops! The page '{path}' does not exist!
                </motion.h1>
    
                <motion.p variants={itemVariants} className={styles.description}>
                    It looks like this address leads to a non-existent project or page.
                    Let's head back to the main page!
                </motion.p>

                <motion.button
                    variants={itemVariants}
                    className={styles.homeButton}
                    onClick={() => navigate("/")}
                >
                    Back to Home
                </motion.button>
        </motion.div>
    );
}
