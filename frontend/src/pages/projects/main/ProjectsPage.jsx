import styles from './ProjectsPage.module.scss'
import { useState, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import { projects } from "@data/data.js";
import ProjectCard from "@pages/projects/main/objects/ProjectCard.jsx";
import Dropdown from "@utils/Dropdown.jsx";
import { findStackEntryByName, findStackEntryById, Stack } from "@data/static.jsx";

export default () => {
    const sessionPath = "selected_stack";
    const defaultFlag = "Not selected";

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
        const stackId = sessionStorage.getItem(sessionPath);
        if (stackId) {
            return findStackEntryById(stackId)?.[1] || null;
        }
        return null;
    });

    const handleFilter = useCallback((projectId) => {
        if (!projectId) return false;

        const project = projects[projectId];
        if (!project) return false;

        if (!selectedStack) return true;

        return project.stacks.some(stack => stack === selectedStack);
    }, [selectedStack]);

    const handleSwitch = useCallback((name) => {
        if (name === defaultFlag || !name) {
            sessionStorage.removeItem(sessionPath);
            setSelectedStack(null);
            return;
        }

        const stack = findStackEntryByName(name);
        if (stack) {
            setSelectedStack(stack[1]);
            sessionStorage.setItem(sessionPath, stack[0]);
        }
    }, [defaultFlag]);

    const filteredProjectIds = useMemo(() => {
        return Object.keys(projects).filter(id => handleFilter(id));
    }, [handleFilter]);

    return (
        <div className={styles.projectsBox}>
            <nav>
                <Dropdown
                    options={dropdownOptions}
                    styles={styles}
                    callback={handleSwitch}
                    defaultSelected={selectedStack ? selectedStack.name : null}
                />
            </nav>

            <div
                className={styles.projects}
                key={selectedStack?.name || 'all'}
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
};