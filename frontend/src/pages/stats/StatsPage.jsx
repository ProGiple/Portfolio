import { useState } from 'react';
import { GitHubCalendar } from 'react-github-calendar';
import styles from "./StatsPage.module.scss";

const metrics = [
    { value: "3+ Years", label: "Commercial & Project Experience" },
    { value: "90+", label: "Custom Plugins Built" },
    { value: "20+", label: "High-Load Server Modules" },
    { value: "ICPC '26", label: "Quarterfinalist (Java)" },
];

export default function StatsPage() {
    const [hiddenWidgets, setHiddenWidgets] = useState({});

    const customTheme = {
        light: ['#ebedf0', '#d398ff', '#c071ff', '#a94af8', '#216e39'],
        dark: ['#1b1622', '#422667', '#33007c', '#5b01d9', '#5b0fff'],
    };

    const hideWidget = (key) => {
        setHiddenWidgets((prev) => ({ ...prev, [key]: true }));
    };

    return (
        <div className={styles.stats_page}>
            <div className={styles.metrics_grid}>
                {metrics.map((metric) => (
                    <div key={metric.label} className={styles.metric_card}>
                        <span className={styles.metric_value}>{metric.value}</span>
                        <span className={styles.metric_label}>{metric.label}</span>
                    </div>
                ))}
            </div>

            <div className={styles.github_calendar_container}>
                <h3>GitHub Contributions</h3>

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

            {(!hiddenWidgets.stats || !hiddenWidgets.langs || !hiddenWidgets.streak) && (
                <div className={styles.widgets_section}>
                    <h3>GitHub Analytics</h3>
                    <div className={styles.widgets_row}>
                        {!hiddenWidgets.stats && (
                            <a href="https://github.com/ProGiple" target="_blank" rel="noopener noreferrer">
                                <img
                                    src="https://github-readme-stats.vercel.app/api?username=ProGiple&show_icons=true&hide=stars,prs&count_private=true&title_color=ff0090&text_color=e2e8f0&icon_color=ff0090&bg_color=0f1117&border_color=2e303a&border_radius=10"
                                    alt="GitHub Stats"
                                    onError={() => hideWidget('stats')}
                                />
                            </a>
                        )}
                        {!hiddenWidgets.langs && (
                            <a href="https://github.com/ProGiple" target="_blank" rel="noopener noreferrer">
                                <img
                                    src="https://github-readme-stats.vercel.app/api/top-langs/?username=ProGiple&layout=compact&langs_count=8&title_color=ff0090&text_color=e2e8f0&icon_color=ff0090&bg_color=0f1117&border_color=2e303a&border_radius=10&custom_title=Top%20Languages"
                                    alt="Top Languages"
                                    onError={() => hideWidget('langs')}
                                />
                            </a>
                        )}
                    </div>
                    {!hiddenWidgets.streak && (
                        <div className={styles.streak_row}>
                            <a href="https://github.com/ProGiple" target="_blank" rel="noopener noreferrer">
                                <img
                                    src="https://github-readme-streak-stats.herokuapp.com/?user=ProGiple&theme=dark&background=0f1117&border=2e303a&border_radius=10&ring=ff0090&fire=ff0090&currStreakLabel=ff0090&sideLabels=e2e8f0&currStreakNum=ffffff&sideNums=ffffff&dates=94a3b8"
                                    alt="GitHub Streak"
                                    onError={() => hideWidget('streak')}
                                />
                            </a>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
