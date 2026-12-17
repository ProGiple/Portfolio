import { marked } from "marked";
import aboutDescription from '@assets/about.md?raw'
import {useEffect, useState} from "react";
import styles from './AboutPage.module.scss';

export default () => {
    const [renderedAboutInformation, setRenderedAboutInformation] = useState('');

    useEffect(() => {
        setRenderedAboutInformation(marked.parse(aboutDescription));
    })

    return (
        <>
            <div className={styles.about_me_box} dangerouslySetInnerHTML={{ __html: renderedAboutInformation }} />
        </>
    )
}