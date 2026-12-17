import styles from "../ProjectsPage.module.scss";
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Lock } from 'lucide-react';

export default function ProjectCard({ id, project }) {
    const { name, stacks, description, badge, closed } = project;
    const navigator = useNavigate();

    return (
        <article onClick={() => navigator(`/projects/${id}`)} className={styles.project}>
            <div className={styles.cardHeader}>
                <h3 className={styles.name}>{name}</h3>
                {closed ? (
                    <span className={`${styles.statusPill} ${styles.closedPill}`} title="Closed commercial source">
                        <Lock size={11} />
                        <span>Closed</span>
                    </span>
                ) : badge ? (
                    <span className={styles.statusPill}>{badge}</span>
                ) : null}
            </div>

            <p className={styles.description}>
                {description}
            </p>

            <div className={styles.cardFooter}>
                <div className={styles.stackList}>
                    {stacks.slice(0, 6).map((stack, i) => {
                        const variant = stack.svgVariant || 'original';
                        const path = `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${stack.svgPath}/${stack.svgPath}-${variant}.svg`;
                        return (
                            <img src={path} alt={stack.name} title={stack.name} key={i} />
                        )
                    })}
                </div>
                <span className={styles.relocateButton} aria-hidden="true">
                    <ArrowUpRight size={18} />
                </span>
            </div>
        </article>
    )
}
