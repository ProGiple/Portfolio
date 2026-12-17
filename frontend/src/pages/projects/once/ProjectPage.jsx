import styles from './ProjectPage.module.scss'
import { useParams, useNavigate } from "react-router-dom";
import { projects } from "@data/data.js";
import { useEffect, useState } from "react";
import { marked } from "marked";
import DOMPurify from "dompurify";
import { ArrowLeft, ExternalLink, Lock } from "lucide-react";

const projectMarkdownFiles = import.meta.glob('@assets/projects/*.md', {
    query: '?raw',
    import: 'default'
});

export default function ProjectPage() {
    const { projectId } = useParams();
    const navigate = useNavigate();
    const isValidProject = Boolean(projectId && Object.hasOwn(projects, projectId));
    const project = isValidProject ? projects[projectId] : null;
    const [renderedInformation, setRenderedInformation] = useState('');

    useEffect(() => {
        if (!isValidProject) {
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
                            <ArrowLeft size={16} />
                            <span>Back to Projects</span>
                        </button>
                    </div>
                ) : (
                    <>
                        <div className={styles.topBar}>
                            <button className={styles.backButton} onClick={() => navigate("/projects")}>
                                <ArrowLeft size={16} />
                                <span>Back to Projects</span>
                            </button>

                            <div className={styles.titleRow}>
                                <h1 className={styles.projectTitle}>{project.name}</h1>
                                {project.closed ? (
                                    <span className={`${styles.badge} ${styles.closedBadge}`}>
                                        <Lock size={12} />
                                        <span>Closed Source</span>
                                    </span>
                                ) : project.badge ? (
                                    <span className={styles.badge}>{project.badge}</span>
                                ) : null}
                            </div>

                            <div className={styles.metaRow}>
                                <div className={styles.stackBadges}>
                                    {project.stacks.map((stack) => (
                                        <span key={stack.name} className={styles.stackChip}>
                                            <img
                                                src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${stack.svgPath}/${stack.svgPath}-${stack.svgVariant || 'original'}.svg`}
                                                alt={stack.name}
                                            />
                                            <span>{stack.name}</span>
                                        </span>
                                    ))}
                                </div>

                                {project.links && (project.links.github || project.links.modrinth || project.links.demo) && (
                                    <div className={styles.externalLinks}>
                                        {project.links.github && (
                                            <a href={project.links.github} target="_blank" rel="noopener noreferrer" className={styles.extLink}>
                                                <span>GitHub</span>
                                                <ExternalLink size={14} />
                                            </a>
                                        )}
                                        {project.links.modrinth && (
                                            <a href={project.links.modrinth} target="_blank" rel="noopener noreferrer" className={styles.extLink}>
                                                <span>Modrinth</span>
                                                <ExternalLink size={14} />
                                            </a>
                                        )}
                                        {project.links.demo && (
                                            <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className={styles.extLink}>
                                                <span>Live Demo</span>
                                                <ExternalLink size={14} />
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className={styles.information} dangerouslySetInnerHTML={{ __html: renderedInformation }} />
                    </>
                )
            }
        </div>
    )
}
