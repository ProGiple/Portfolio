import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.resolve(__dirname, "../public/github-stats.json");

const headers = {
    "Accept": "application/vnd.github+json",
    "User-Agent": "ProGiple-Portfolio-Updater"
};

if (process.env.GITHUB_TOKEN) {
    headers["Authorization"] = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function fetchJson(url) {
    const res = await fetch(url, { headers });
    if (!res.ok) {
        throw new Error(`HTTP ${res.status} for ${url}`);
    }
    return res.json();
}

async function main() {
    const [user, repos] = await Promise.all([
        fetchJson("https://api.github.com/users/ProGiple"),
        fetchJson("https://api.github.com/users/ProGiple/repos?per_page=100&sort=updated")
    ]);

    const snapshot = {
        updatedAt: new Date().toISOString(),
        user: {
            login: user.login,
            public_repos: user.public_repos,
            created_at: user.created_at
        },
        repos: repos.map((r) => ({
            id: r.id,
            name: r.name,
            html_url: r.html_url,
            language: r.language,
            fork: r.fork,
            stargazers_count: r.stargazers_count,
            forks_count: r.forks_count,
            pushed_at: r.pushed_at
        }))
    };

    fs.writeFileSync(outPath, JSON.stringify(snapshot, null, 2) + "\n", "utf8");
    console.log(`Updated ${outPath} (${snapshot.repos.length} repos)`);
}

main().catch((err) => {
    console.error("Failed to update GitHub stats:", err);
    process.exit(1);
});
