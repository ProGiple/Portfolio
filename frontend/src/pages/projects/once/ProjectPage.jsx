import styles from './ProjectPage.module.scss'
import { useParams, useNavigate } from "react-router-dom";
import { projects } from "@data/data.js";
import { useEffect, useState } from "react";
import { marked } from "marked";
import DOMPurify from "dompurify";

const projectMarkdownFiles = import.meta.glob('@assets/projects/*.md', {
    query: '?raw',
    import: 'default'
});

export default () => {
    const { projectId } = useParams();
    const navigate = useNavigate();
    const isValidProject = Boolean(projectId && Object.hasOwn(projects, projectId));
    const project = isValidProject ? projects[projectId] : null;
    const [renderedInformation, setRenderedInformation] = useState('');

    useEffect(() => {
        if (!isValidProject) {
            setRenderedInformation('');
            return;
        }

        let cancelled = false;
        const matchedPath = Object.keys(projectMarkdownFiles).find((path) =>
            path.endsWith(`/${projectId}.md`)
        );

        const loadMarkdown = async () => {
            if (!matchedPath) {
                return '<p>Project documentation is not available yet.</p>';
            }
            try {
                const markdown = await projectMarkdownFiles[matchedPath]();
                return DOMPurify.sanitize(marked.parse(markdown));
            } catch (error) {
                console.error('Failed to load project markdown:', error);
                return '<p>Failed to load project description.</p>';
            }
        };

        loadMarkdown().then((html) => {
            if (!cancelled) {
                setRenderedInformation(html);
            }
        });

        return () => {
            cancelled = true;
        };
    }, [projectId, isValidProject]);

    return (
        <div className={styles.projectPage}>
            {
                !project ? (
                    <div className={styles.notFound}>
                        <span>Project not found!</span>
                        <button className={styles.backButton} onClick={() => navigate("/projects")}>
                            Back to Projects
                        </button>
                    </div>
                ) : (
                    <div className={styles.information} dangerouslySetInnerHTML={{ __html: renderedInformation }} />
                )
            }
        </div>
    )
}
