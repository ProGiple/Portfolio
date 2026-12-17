import { useEffect, useRef } from 'react';
import styles from '@pages/mainPage/MainPage.module.scss';
import { achievements, experience } from "@data/experience.js";

function InfiniteCarousel({ items, direction = "right", speed = 0.55, renderItem }) {
    const viewportRef = useRef(null);
    const trackRef = useRef(null);
    const groupRef = useRef(null);
    const offsetRef = useRef(0);
    const pausedRef = useRef(false);

    useEffect(() => {
        const viewport = viewportRef.current;
        const track = trackRef.current;
        const group = groupRef.current;
        if (!viewport || !track || !group) return;

        let rafId = null;

        const wrapOffset = (val, width) => {
            if (width <= 0) return 0;
            return ((val % width) + width) % width - width;
        };

        offsetRef.current = -group.offsetWidth;

        const tick = () => {
            const width = group.offsetWidth;
            if (!pausedRef.current && width > 0) {
                const delta = direction === "right" ? speed : -speed;
                offsetRef.current = wrapOffset(offsetRef.current + delta, width);
                track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
            }
            rafId = requestAnimationFrame(tick);
        };

        const handleWheel = (e) => {
            if (!pausedRef.current) return;
            const width = group.offsetWidth;
            if (width <= 0) return;

            e.preventDefault();
            const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
            offsetRef.current = wrapOffset(offsetRef.current - delta * 0.85, width);
            track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        };

        viewport.addEventListener("wheel", handleWheel, { passive: false });
        rafId = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(rafId);
            viewport.removeEventListener("wheel", handleWheel);
        };
    }, [direction, speed]);

    return (
        <div
            ref={viewportRef}
            className={styles.marqueeViewport}
            onMouseEnter={() => { pausedRef.current = true; }}
            onMouseLeave={() => { pausedRef.current = false; }}
        >
            <div ref={trackRef} className={styles.marqueeTrack}>
                {[0, 1, 2].map((copyIdx) => (
                    <div
                        key={copyIdx}
                        ref={copyIdx === 0 ? groupRef : null}
                        className={styles.marqueeGroup}
                    >
                        {items.map((item, idx) => renderItem(item, `${copyIdx}-${idx}`))}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function ExperienceSection() {
    return (
        <section className={styles.experienceSection}>
            <div className={styles.sectionHeader}>
                <h3>Experience</h3>
            </div>

            <InfiniteCarousel
                items={experience}
                direction="right"
                speed={0.55}
                renderItem={(item, key) => (
                    <article key={key} className={styles.timelineCard}>
                        <div className={styles.cardBody}>
                            <h4 className={styles.roleTitle}>{item.role}</h4>
                            <span className={styles.companyName}>{item.company}</span>
                            <p className={styles.expSummary}>{item.summary}</p>
                            <ul className={styles.expHighlights}>
                                {item.highlights.map((line, i) => (
                                    <li key={i}>{line}</li>
                                ))}
                            </ul>
                        </div>
                        <div className={styles.cardDateFooter}>
                            <span>{item.period}</span>
                        </div>
                    </article>
                )}
            />

            <div className={styles.sectionHeader}>
                <h3>Education &amp; Achievements</h3>
            </div>

            <InfiniteCarousel
                items={achievements}
                direction="left"
                speed={0.5}
                renderItem={(item, key) => (
                    <div key={key} className={styles.achievementCard}>
                        <div className={styles.cardBody}>
                            <h4>{item.title}</h4>
                            <p>{item.description}</p>
                        </div>
                        <div className={styles.cardDateFooter}>
                            <span>{item.meta}</span>
                        </div>
                    </div>
                )}
            />
        </section>
    )
}
