import styles from './ProjectsPage.module.scss'
import { useState, useMemo, useCallback } from "react";
import { projects } from "@data/data.js";
import ProjectCard from "@pages/projects/main/objects/ProjectCard.jsx";
import Dropdown from "@utils/Dropdown.jsx";
import { findStackEntryByName, findStackEntryById } from "@data/static.jsx";

export default function ProjectsPage() {
    const sessionPath = "selected_stack";
    const defaultFlag = "All Technologies";
    const [visibilityFilter, setVisibilityFilter] = useState("all");

    const useCountStacks = useMemo(() => {
        const map = new Map();

        for (let projectKey in projects) {
            for (let stack of projects[projectKey].stacks) {
                const amo = (map.get(stack) || 0) + 1;
                map.set(stack, amo);
            }
        }

        return map;
    }, []);

    const dropdownOptions = useMemo(() => {
        const sortedStacks = Object.values(projects)
            .flatMap((project) => project.stacks)
            .sort((s1, s2) => {
                const count1 = useCountStacks.get(s1) || 0;
                const count2 = useCountStacks.get(s2) || 0;
                return count2 - count1;
            })
            .map((stack) => stack.name);

        const uniqueNames = [];
        const seen = new Set();
        for (const name of sortedStacks) {
            if (!seen.has(name)) {
                seen.add(name);
                uniqueNames.push(name);
            }
        }

        return [defaultFlag, ...uniqueNames];
    }, [useCountStacks, defaultFlag]);

    const [selectedStack, setSelectedStack] = useState(() => {
        try {
            const stackId = sessionStorage.getItem(sessionPath);
            if (stackId) {
                return findStackEntryById(stackId)?.[1] || null;
            }
        } catch {
            // ignore storage errors
        }
        return null;
    });

    const handleFilter = useCallback((projectId) => {
        if (!projectId) return false;

        const project = projects[projectId];
        if (!project) return false;

        if (visibilityFilter === "open" && project.closed) return false;
        if (visibilityFilter === "closed" && !project.closed) return false;

        if (!selectedStack) return true;

        return project.stacks.some(stack => stack === selectedStack);
    }, [selectedStack, visibilityFilter]);

    const handleSwitch = useCallback((name) => {
        if (name === defaultFlag || !name) {
            try {
                sessionStorage.removeItem(sessionPath);
            } catch {
                // ignore
            }
            setSelectedStack(null);
            return;
        }

        const stack = findStackEntryByName(name);
        if (stack) {
            setSelectedStack(stack[1]);
            try {
                sessionStorage.setItem(sessionPath, stack[0]);
            } catch {
                // ignore
            }
        }
    }, [defaultFlag]);

    const filteredProjectIds = useMemo(() => {
        return Object.keys(projects).filter(id => handleFilter(id));
    }, [handleFilter]);

    return (
        <div className={styles.projectsBox}>
            <nav className={styles.controlsBar}>
                <Dropdown
                    options={dropdownOptions}
                    styles={styles}
                    callback={handleSwitch}
                    defaultSelected={selectedStack ? selectedStack.name : null}
                />

                <div className={styles.filterPills}>
                    <button
                        type="button"
                        onClick={() => setVisibilityFilter("all")}
                        className={`${styles.filterPill} ${visibilityFilter === "all" ? styles.activePill : ""}`}
                    >
                        All
                    </button>
                    <button
                        type="button"
                        onClick={() => setVisibilityFilter("open")}
                        className={`${styles.filterPill} ${visibilityFilter === "open" ? styles.activePill : ""}`}
                    >
                        Open Source
                    </button>
                    <button
                        type="button"
                        onClick={() => setVisibilityFilter("closed")}
                        className={`${styles.filterPill} ${visibilityFilter === "closed" ? styles.activePill : ""}`}
                    >
                        Closed Source
                    </button>
                </div>

                <span className={styles.countLabel}>
                    {filteredProjectIds.length} projects
                </span>
            </nav>

            <div
                className={styles.projects}
                key={`${selectedStack?.name || 'all'}-${visibilityFilter}`}
            >
                {filteredProjectIds.map((projectId) => {
                    const project = projects[projectId];
                    return (
                        <ProjectCard
                            id={projectId}
                            project={project}
                            key={projectId}
                        />
                    );
                })}
            </div>
        </div>
    );
}
