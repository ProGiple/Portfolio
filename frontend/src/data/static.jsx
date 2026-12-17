import { Home, User, Cpu, BarChart3, Mail, Box, GitBranch } from 'lucide-react';

export const StackLevel = Object.freeze({
    NEWBIE: { display: 'Newbie', priority: 1 },
    JUNIOR: { display: 'Junior', priority: 5 },
    MIDDLE: { display: 'Middle', priority: 10 },
    SENIOR: { display: 'Senior', priority: 20 },
    LEAD: { display: 'Lead', priority: 30 },
})

function createStack(name, svgPath = null, svgVariant = 'original') {
    return { name: name, svgPath: svgPath ? svgPath : name.toLowerCase(), svgVariant };
}

export const Stack = Object.freeze({
    HTML: createStack("HTML", "html5"),
    CSS: createStack("CSS", "css3"),
    SCSS: createStack("SCSS", "sass"),
    TailwindCSS: createStack("TailwindCSS", "tailwindcss"),
    JavaScript: createStack("JavaScript"),
    TypeScript: createStack("TypeScript"),
    Node: createStack("Node.js", "nodejs"),
    Java: createStack("Java"),
    CSharp: createStack("C#", "csharp"),
    DotNet: createStack(".NET", "dotnetcore"),
    Python: createStack("Python"),
    PHP: createStack("PHP"),
    C: createStack("C"),
    CPlusPlus: createStack("C++", "cplusplus"),
    Kotlin: createStack("Kotlin"),
    MySQL: createStack("MySQL"),
    PostgreSQL: createStack("PostgreSQL"),
    SQL: createStack("SQL", "sqldeveloper"),
    MariaDB: createStack("MariaDB"),
    SQLite: createStack("SQLite", "sqlite"),
    Redis: createStack("Redis"),
    Git: createStack("Git"),
    GitLab: createStack("GitLab"),
    Yaml: createStack("YAML", "yaml"),
    WebStorm: createStack("WebStorm"),
    Vue: createStack("Vue.js", "vuejs"),
    VSCode: createStack("VSCode"),
    Vite: createStack("Vite", "vitejs"),
    Unity: createStack("Unity"),
    Ubuntu: createStack("Ubuntu"),
    Linux: createStack("Linux"),
    Bash: createStack("Bash"),
    Docker: createStack("Docker"),
    Kubernetes: createStack("Kubernetes"),
    Trello: createStack("Trello"),
    Jira: createStack("Jira"),
    Spring: createStack("Spring"),
    Hibernate: createStack("Hibernate"),
    JUnit: createStack("JUnit"),
    Ruby: createStack("Ruby"),
    Rust: createStack("Rust"),
    Rider: createStack("Rider"),
    Qt: createStack("Qt"),
    Nuxt: createStack("Nuxt"),
    Maven: createStack("Maven"),
    Gradle: createStack("Gradle"),
    React: createStack("React"),
})

export const findStackEntryById = (id) => {
    return Object.entries(Stack).find((e) => e[0] === id);
}

export const findStackEntryByName = (id) => {
    return Object.entries(Stack).find((e) => e[1].name === id);
}

function createSocialType(name, logoPath = '/socials/Platform={name}, Color=Original.svg', icon = null) {
    return { name: name, logoPath: logoPath ? logoPath.replace("{name}", name) : null, icon };
}

export const SocialType = Object.freeze({
    GitHub: createSocialType('Github'),
    GitLab: createSocialType('GitLab', null, GitBranch),
    LinkedIn: createSocialType('LinkedIn'),
    Modrinth: createSocialType('Modrinth', null, Box),
    Youtube: createSocialType('YouTube'),
    Facebook: createSocialType('Facebook'),
    Twitter: createSocialType('X (Twitter)'),
    Twitch: createSocialType('Twitch'),
    Discord: createSocialType('Discord'),
    Instagram: createSocialType('Instagram'),
    Telegram: createSocialType('Telegram'),
    Email: createSocialType('Email', null, Mail),
})

export const pageSettings = new Map([
    ['main', { display: 'Main Page', icon: Home }],
    ['about', { display: 'About me', icon: User }],
    ['projects', { display: 'Projects', icon: Cpu }],
    ['stats', { display: 'Stats', icon: BarChart3 }]
])

export function getNowPageName() {
    const url = window.location.href.split("/");
    return url[3] || "main";
}
