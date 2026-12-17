import styles from '@pages/mainPage/MainPage.module.scss';
import { achievements, experience } from "@data/experience.js";

export default function ExperienceSection() {
    return (
        <section className={styles.experienceSection}>
            <div className={styles.sectionHeader}>
                <h3>Experience</h3>
            </div>

            <div className={styles.marqueeViewport}>
                <div className={`${styles.marqueeTrack} ${styles.marqueeRight}`}>
                    {[...experience, ...experience].map((item, idx) => (
                        <article key={`${item.role}-${idx}`} className={styles.timelineCard}>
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
            </div>

            <div className={styles.sectionHeader}>
                <h3>Education &amp; Achievements</h3>
            </div>

            <div className={styles.marqueeViewport}>
                <div className={`${styles.marqueeTrack} ${styles.marqueeLeft}`}>
                    {[...achievements, ...achievements].map((item, idx) => (
                        <div key={`${item.title}-${idx}`} className={styles.achievementCard}>
                            <h4>{item.title}</h4>
                            <span className={styles.achievementMeta}>{item.meta}</span>
                            <p>{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
