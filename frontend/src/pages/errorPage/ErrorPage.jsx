import styles from "./ErrorPage.module.scss"
import { motion } from 'framer-motion';
import {useNavigate} from 'react-router-dom';
import {getNowPageName} from "@data/static.jsx";

export default () => {
    const navigate = useNavigate();
    
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
                delayChildren: 0.2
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
            onClick={() => navigate("/")}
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
                    Oops! The page '{getNowPageName()}' is not exists!
                </motion.h1>
    
                <motion.p variants={itemVariants} className={styles.description}>
                    It looks like this address leads to a non-existent project or page.
                    Let's go to the main page!
                </motion.p>
        </motion.div>
    );
}