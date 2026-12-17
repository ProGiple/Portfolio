import { marked } from "marked";
import DOMPurify from "dompurify";
import aboutDescription from '@assets/about.md?raw'
import { useMemo } from "react";
import styles from './AboutPage.module.scss';

export default function AboutPage() {
    const renderedAboutInformation = useMemo(() => {
        return DOMPurify.sanitize(marked.parse(aboutDescription));
    }, []);

    return (
        <div className={styles.about_me_box} dangerouslySetInnerHTML={{ __html: renderedAboutInformation }} />
    )
}
