import styles from "../ProjectsPage.module.scss";
import nav_arrow_img from "/nav_arrow.svg";
import {useNavigate} from 'react-router-dom';
import {AnimatePresence, motion} from 'framer-motion';

export default ({id, project}) => {
    const { name, stacks, description } = project;
    const circleCount = 3;
    const navigator = useNavigate();

    return (
            <div onClick={() => navigator(`/projects/${id}`)} className={styles.project} key={id}>
                <div className={styles.notifiers}>
                    {
                        [...Array(circleCount)].map((_, i) => <div className={styles.circle} key={i} />)
                    }
                </div>
                <span className={`${styles.item} ${styles.name}`}>
                {name}
            </span>
                <p className={`${styles.item} ${styles.description}`}>
                    {description}
                </p>
                <div className={`${styles.item} ${styles.stackList}`}>
                    {stacks.map((stack, i) => {
                        let path = `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${stack.svgPath}/${stack.svgPath}-original.svg`;
                        return (
                            <img src={path} alt={stack.name} key={i} />
                        )
                    })}
                </div>
                <div className={`${styles.item} ${styles.relocateButton}`}>
                    <img src={nav_arrow_img} alt="arrow" />
                </div>
            </div>
    )
}