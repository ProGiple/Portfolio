import styles from '@pages/mainPage/MainPage.module.scss'
import { profile } from "@data/data.js";
import TypeWriter from "@utils/TypeWriter.jsx";
import SocialLink from "@pages/mainPage/objects/SocialLink.jsx";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default () => {
    const [profileLogoIndex, setProfileLogoIndex] = useState(() => {
        try {
            const savedData = sessionStorage.getItem("profile_logo_index");
            const parsed = savedData !== null ? JSON.parse(savedData) : 0;
            return Number.isInteger(parsed) && parsed >= 0 && parsed < profile.logos.length ? parsed : 0;
        } catch {
            return 0;
        }
    });

    useEffect(() => {
        try {
            sessionStorage.setItem("profile_logo_index", JSON.stringify(profileLogoIndex));
        } catch {
            // ignore storage errors
        }
    }, [profileLogoIndex]);

    const handleLogoClickEvent = () => {
        let newIndex = profileLogoIndex + 1;
        setProfileLogoIndex(newIndex % profile.logos.length);
    }

    return (
        <>
            <div className={styles.personalCard}>
                <div className={styles.nameCard}>
                    <motion.div className={styles.nameCardItem} drag dragConstraints={{ left: -35, right: 35, top: -35, bottom: 35 }} >
                        <img
                            className={styles.profileImage}
                            src={`/profile_logos/${profile.logos[profileLogoIndex]}`}
                            alt="profile image"
                            draggable={false}
                            onClick={() => handleLogoClickEvent()}
                        />
                    </motion.div>
                    <div className={`${styles.nameCardItem} ${styles.nameCardText}`}>
                        <h2>
                            <TypeWriter preWaitTime={700}
                                        texts={profile.names}
                                        textClass={styles.typewriter}
                                        cursorClass={styles.cursor}
                                        printSpeed={140}
                                        removeSpeed={40}
                            />
                        </h2>

                        {profile.description.map((line, index) => <h4 key={index}>{line}</h4>)}
                    </div>
                </div>
                <nav className={styles.socials}>
                    {profile.links.map((link, index) => (
                        <SocialLink link={link} key={index} styleClass={styles.socialItem} />
                    ))}
                </nav>
            </div>
        </>
    )
}
