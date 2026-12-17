import styles from '@pages/mainPage/MainPage.module.scss';
import { achievements, experience } from "@data/data.js";
import { Award, Briefcase } from "lucide-react";

export default function ExperienceSection() {
    return (
        <section className={styles.experienceSection}>
            <div className={styles.sectionHeader}>
                <Briefcase size={18} className={styles.sectionIcon} />
                <h3>Experience</h3>
            </div>

            <div className={styles.timeline}>
                {experience.map((item, idx) => (
                    <article key={idx} className={styles.timelineCard}>
                        <div className={styles.timelineTop}>
                            <div>
                                <h4 className={styles.roleTitle}>{item.role}</h4>
                                <span className={styles.companyName}>{item.company}</span>
                            </div>
                            <span className={styles.periodBadge}>{item.period}</span>
                        </div>
                        <p className={styles.expSummary}>{item.summary}</p>
                        <ul className={styles.expHighlights}>
                            {item.highlights.map((line, i) => (
                                <li key={i}>{line}</li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>

            <div className={styles.sectionHeader}>
                <Award size={18} className={styles.sectionIcon} />
                <h3>Education &amp; Achievements</h3>
            </div>

            <div className={styles.achievementsGrid}>
                {achievements.map((item, idx) => (
                    <div key={idx} className={styles.achievementCard}>
                        <h4>{item.title}</h4>
                        <span className={styles.achievementMeta}>{item.meta}</span>
                        <p>{item.description}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}
