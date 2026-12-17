import { myStacks } from "@data/data.js";
import styles from '@pages/mainPage/MainPage.module.scss'
import StackCard from "@pages/mainPage/objects/StackCard.jsx";
import { motion } from "framer-motion";
import {useEffect, useState} from "react";

export default () => {
    const [containerAnimated, setContainerAnimated] = useState(() => {
        const value = sessionStorage.getItem("stack_container_is_animated");
        return value ? JSON.parse(value) : false;
    });

    useEffect(() => {
        if (containerAnimated) {
            setContainerAnimated(() => !containerAnimated);
        }
        sessionStorage.setItem("stack_container_is_animated", !containerAnimated);
    }, [containerAnimated]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            }
        },
    }

    return (
        <motion.div variants={containerVariants} initial={containerAnimated ? "false" : "hidden"} animate="visible" className={styles.stacks}>
            {
                myStacks.sort((a, b) => {
                    if (a.isMain)
                        return -1;
                    else if (b.isMain)
                        return 1;
                    else if (a.inActiveLearning)
                        return -1;
                    else if (b.inActiveLearning)
                        return 1;
                    else
                        return a.stack.priority - b.stack.priority;
                }).map((stack, index) => <StackCard key={index} stackCompound={stack} />)
            }
        </motion.div>
    )
}