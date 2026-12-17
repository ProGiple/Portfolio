import styles from '@pages/mainPage/MainPage.module.scss'
import { profile } from "@data/data.js";
import TypeWriter from "@utils/TypeWriter.jsx";
import SocialLink from "@pages/mainPage/objects/SocialLink.jsx";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Download, MapPin } from "lucide-react";

export default function PersonalCard() {
    const [copied, setCopied] = useState(false);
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

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            window.location.href = `mailto:${profile.email}`;
        }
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

                        <div className={styles.metaRow}>
                            <a
                                href="https://www.openstreetmap.org/?mlat=53.9006&mlon=27.5590#map=12/53.9006/27.5590"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.metaChip}
                                title="View location on OpenStreetMap"
                            >
                                <MapPin size={14} />
                                <span>{profile.location}</span>
                            </a>
                            <button
                                type="button"
                                onClick={handleCopyEmail}
                                className={styles.metaChip}
                                title="Copy email address"
                            >
                                {copied ? <Check size={14} /> : <Copy size={14} />}
                                <span>{copied ? "Copied!" : profile.email}</span>
                            </button>
                            <a
                                href={profile.resumeUrl}
                                download="Vladislav_Snytko_Resume.pdf"
                                className={styles.metaChip}
                            >
                                <Download size={14} />
                                <span>Download Resume</span>
                            </a>
                        </div>
                    </div>
                </div>

                <nav className={styles.socials}>
                    {profile.links.map((link, index) => (
                        <SocialLink link={link} key={index} styleClass={styles.socialItem} />
                    ))}
                </nav>

                <div className={styles.statusBadge}>
                    <span className={styles.statusDot} />
                    <span>{profile.availability}</span>
                </div>
            </div>
        </>
    )
}
