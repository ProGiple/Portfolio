import styles from './ProjectPage.module.scss'
import {useParams} from "react-router-dom";
import {projects} from "@data/data.js";
import {useEffect, useState} from "react";
import {marked} from "marked";

export default () => {
    const { projectId } = useParams();
    const project = projects[projectId];
    const [renderedInformation, setRenderedInformation] = useState('');

    useEffect(() => {
        const loadMarkdown = async () => {
            try {
                const module = await import(`/src/assets/projects/${projectId}.md?raw`);
                const markdown = module.default;
                return await marked.parse(markdown);
            } catch (error) {
                console.error('Ошибка загрузки markdown:', error);
                return '<p>Failed to load project description</p>';
            }
        };

        if (projectId) {
            loadMarkdown().then(v => setRenderedInformation(v));
        }
    }, [projectId]);

    return (
        <div>
            {
                !project ? (
                    <span>
                        Страница с проектом не была найдена!
                    </span>
                ) : (
                    <>
                        <div className={styles.information} dangerouslySetInnerHTML={{ __html: renderedInformation }} />
                    </>
                )
            }
        </div>
    )
}