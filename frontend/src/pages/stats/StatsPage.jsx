import React from 'react';
import {GitHubCalendar} from 'react-github-calendar'; // Исправлен импорт (убрали {})
import styles from "./StatsPage.module.scss";

export default () => {
    const customTheme = {
        light: ['#ebedf0', '#d398ff', '#c071ff', '#a94af8', '#216e39'],
        dark: ['#1b1622', '#422667', '#33007c', '#5b01d9', '#5b0fff'],
    };

    return (
        <div className={styles.github_calendar_container}>
            <h3>GitHub Stats</h3>

            {/* Внутренний контейнер, который гарантирует плавный скролл */}
            <div className={styles.calendar_scroll_wrapper}>
                <GitHubCalendar
                    username="ProGiple"
                    theme={customTheme}
                    colorScheme="dark"
                    blockSize={12}
                    blockMargin={4}
                />
            </div>
        </div>
    );
};