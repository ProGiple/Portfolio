import { useEffect, useMemo, useState } from 'react';
import { GitHubCalendar } from 'react-github-calendar';
import { ExternalLink, GitFork, Star } from 'lucide-react';
import styles from "./StatsPage.module.scss";

const CACHE_KEY = "github_stats_daily_v2";
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

const careerMetrics = [
    { value: "3+ Years", label: "Commercial & Project Experience" },
    { value: "90+", label: "Custom Plugins Built" },
    { value: "20+", label: "High-Load Server Modules" },
    { value: "ICPC '26", label: "Quarterfinalist (Java)" },
];

const langColors = {
    Java: "#b07219",
    "C++": "#f34b7d",
    JavaScript: "#f1e05a",
    TypeScript: "#3178c6",
    "C#": "#178600",
    QML: "#44a51c",
    HTML: "#e34c26",
    CSS: "#563d7c",
    SCSS: "#c6538c",
    Python: "#3572A5",
    Kotlin: "#A97BFF",
};

function readLocalCache() {
    try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (parsed && parsed.user && parsed.repos && Date.now() - parsed.cachedAt < CACHE_TTL_MS) {
            return parsed;
        }
    } catch {
        // ignore storage errors
    }
    return null;
}

function writeLocalCache(payload) {
    try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({
            cachedAt: Date.now(),
            updatedAt: payload.updatedAt || new Date().toISOString(),
            user: payload.user,
            repos: payload.repos
        }));
    } catch {
        // ignore storage errors
    }
}

export default function StatsPage() {
    const [githubData, setGithubData] = useState(() => readLocalCache());
    const [loading, setLoading] = useState(() => !readLocalCache());
    const [error, setError] = useState(null);

    const customTheme = {
        light: ['#ebedf0', '#d398ff', '#c071ff', '#a94af8', '#216e39'],
        dark: ['#1b1622', '#422667', '#33007c', '#5b01d9', '#5b0fff'],
    };

    useEffect(() => {
        let cancelled = false;
        const existing = readLocalCache();
        if (existing) {
            return;
        }

        const refreshFromGitHub = async () => {
            const [userRes, reposRes] = await Promise.all([
                fetch("https://api.github.com/users/ProGiple"),
                fetch("https://api.github.com/users/ProGiple/repos?per_page=100&sort=updated")
            ]);

            if (!userRes.ok || !reposRes.ok) {
                throw new Error(`GitHub API error (${userRes.status}/${reposRes.status})`);
            }

            const [user, repos] = await Promise.all([userRes.json(), reposRes.json()]);
            return {
                updatedAt: new Date().toISOString(),
                user,
                repos
            };
        };

        const loadStats = async () => {
            let snapshotLoaded = false;

            try {
                const snapRes = await fetch("/github-stats.json");
                if (snapRes.ok) {
                    const snapshot = await snapRes.json();
                    if (snapshot && snapshot.user && snapshot.repos) {
                        snapshotLoaded = true;
                        if (!cancelled) {
                            setGithubData(snapshot);
                            setError(null);
                            setLoading(false);
                        }
                        writeLocalCache(snapshot);

                        const ageMs = snapshot.updatedAt ? Date.now() - new Date(snapshot.updatedAt).getTime() : CACHE_TTL_MS;
                        if (ageMs < CACHE_TTL_MS) {
                            return;
                        }
                    }
                }
            } catch {
                // fallback to direct GitHub API
            }

            try {
                const fresh = await refreshFromGitHub();
                writeLocalCache(fresh);
                if (!cancelled) {
                    setGithubData(fresh);
                    setError(null);
                }
            } catch (err) {
                if (!cancelled && !snapshotLoaded) {
                    setError(err.message || "Failed to load GitHub data");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        loadStats();
        return () => {
            cancelled = true;
        };
    }, []);

    const analytics = useMemo(() => {
        if (!githubData) return null;
        const { user, repos, updatedAt } = githubData;
        const ownRepos = repos.filter((r) => !r.fork);
        const totalStars = ownRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
        const totalForks = ownRepos.reduce((sum, r) => sum + (r.forks_count || 0), 0);
        const activeSince = user.created_at ? new Date(user.created_at).getFullYear() : "2023";

        const langCounts = new Map();
        for (const repo of ownRepos) {
            if (repo.language) {
                langCounts.set(repo.language, (langCounts.get(repo.language) || 0) + 1);
            }
        }

        const totalWithLang = [...langCounts.values()].reduce((a, b) => a + b, 0) || 1;
        const topLanguages = [...langCounts.entries()]
            .sort((a, b) => b[1] - a[1])
            .slice(0, 7)
            .map(([name, count]) => ({
                name,
                count,
                percent: Math.round((count / totalWithLang) * 100),
                color: langColors[name] || "#ff0090"
            }));

        const recentRepos = [...ownRepos]
            .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
            .slice(0, 6);

        return {
            publicRepos: user.public_repos ?? ownRepos.length,
            totalStars,
            totalForks,
            activeSince,
            updatedAt,
            topLanguages,
            recentRepos
        };
    }, [githubData]);

    return (
        <div className={styles.stats_page}>
            <div className={styles.metrics_grid}>
                {careerMetrics.map((metric) => (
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

            <div className={styles.analytics_section}>
                <div className={styles.analytics_header}>
                    <h3>Live GitHub Analytics</h3>
                    {analytics?.updatedAt && (
                        <span className={styles.updated_label}>
                            Cached daily · Updated{" "}
                            {new Date(analytics.updatedAt).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric"
                            })}
                        </span>
                    )}
                </div>

                {loading && (
                    <div className={styles.status_note}>Loading live data from GitHub...</div>
                )}

                {!loading && error && (
                    <div className={styles.status_note}>
                        Could not fetch live GitHub stats right now ({error}).{" "}
                        <a href="https://github.com/ProGiple" target="_blank" rel="noopener noreferrer">
                            View profile on GitHub
                        </a>
                    </div>
                )}

                {!loading && analytics && (
                    <>
                        <div className={styles.metrics_grid}>
                            <div className={styles.metric_card}>
                                <span className={styles.metric_value}>{analytics.publicRepos}</span>
                                <span className={styles.metric_label}>Public Repositories</span>
                            </div>
                            <div className={styles.metric_card}>
                                <span className={styles.metric_value}>{analytics.totalStars}</span>
                                <span className={styles.metric_label}>Total Stars</span>
                            </div>
                            <div className={styles.metric_card}>
                                <span className={styles.metric_value}>{analytics.totalForks}</span>
                                <span className={styles.metric_label}>Total Forks</span>
                            </div>
                            <div className={styles.metric_card}>
                                <span className={styles.metric_value}>{analytics.activeSince}</span>
                                <span className={styles.metric_label}>On GitHub Since</span>
                            </div>
                        </div>

                        <div className={styles.analytics_split}>
                            <div className={styles.panel}>
                                <h4>Top Languages (by repositories)</h4>
                                <div className={styles.lang_list}>
                                    {analytics.topLanguages.map((lang) => (
                                        <div key={lang.name} className={styles.lang_item}>
                                            <div className={styles.lang_header}>
                                                <span className={styles.lang_name}>
                                                    <span className={styles.lang_dot} style={{ backgroundColor: lang.color }} />
                                                    {lang.name}
                                                </span>
                                                <span className={styles.lang_meta}>
                                                    {lang.count} repos · {lang.percent}%
                                                </span>
                                            </div>
                                            <div className={styles.lang_bar_track}>
                                                <div
                                                    className={styles.lang_bar_fill}
                                                    style={{ width: `${lang.percent}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className={styles.panel}>
                                <h4>Recently Updated Repositories</h4>
                                <div className={styles.repo_list}>
                                    {analytics.recentRepos.map((repo) => (
                                        <a
                                            key={repo.id}
                                            href={repo.html_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={styles.repo_row}
                                        >
                                            <div className={styles.repo_info}>
                                                <span className={styles.repo_name}>
                                                    {repo.name}
                                                    <ExternalLink size={12} />
                                                </span>
                                                <span className={styles.repo_meta}>
                                                    {repo.language || "Markdown"} · updated{" "}
                                                    {new Date(repo.pushed_at).toLocaleDateString("en-US", {
                                                        month: "short",
                                                        day: "numeric",
                                                        year: "numeric"
                                                    })}
                                                </span>
                                            </div>
                                            <div className={styles.repo_counts}>
                                                <span><Star size={13} /> {repo.stargazers_count}</span>
                                                <span><GitFork size={13} /> {repo.forks_count}</span>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
