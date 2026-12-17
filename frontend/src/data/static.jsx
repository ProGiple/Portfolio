import { Home, User, Cpu, BarChart3 } from 'lucide-react';

export const StackLevel = Object.freeze({
    NEWBIE: { display: 'Newbie', priority: 1 },
    JUNIOR: { display: 'Junior', priority: 5 },
    MIDDLE: { display: 'Middle', priority: 10 },
    SENIOR: { display: 'Senior', priority: 20 },
    LEAD: { display: 'Lead', priority: 30 },
})

function createStack(name, svgPath = null) {
    return { name: name, svgPath: svgPath ? svgPath : name.toLowerCase() };
}

export const Stack = Object.freeze({
    HTML: createStack("HTML", "html5"),
    CSS: createStack("CSS", "css3"),
    JavaScript: createStack("JavaScript"),
    Node: createStack("Node.js", "nodejs"),
    Java: createStack("Java"),
    CSharp: createStack("C#", "csharp"),
    Python: createStack("Python"),
    PHP: createStack("PHP"),
    TypeScript: createStack("TypeScript"),
    C: createStack("C"),
    CPlusPlus: createStack("C++", "cplusplus"),
    Kotlin: createStack("Kotlin"),
    MySQL: createStack("MySQL"),
    PostgreSQL: createStack("PostgreSQL"),
    SQL: createStack("SQL", "sqldeveloper"),
    MariaDB: createStack("MariaDB"),
    Git: createStack("Git"),
    Yaml: createStack("Yaml"),
    WebStorm: createStack("WebStorm"),
    Vue: createStack("Vue.js", "vuejs"),
    VSCode: createStack("VSCode"),
    Vite: createStack("Vite", "vitejs"),
    Unity: createStack("Unity"),
    Ubuntu: createStack("Ubuntu"),
    Trello: createStack("Trello"),
    SQLite: createStack("Sqlite"),
    Spring: createStack("Spring"),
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

function createSocialType(name, logoPath = '/socials/Platform={name}, Color=Original.svg') {
    return {name: name, logoPath: logoPath.replace("{name}", name)};
}

export const SocialType = Object.freeze({
    GitHub: createSocialType('Github'),
    Youtube: createSocialType('YouTube'),
    LinkedIn: createSocialType('LinkedIn'),
    Facebook: createSocialType('Facebook'),
    Twitter: createSocialType('X (Twitter)'),
    Twitch: createSocialType('Twitch'),
    Discord: createSocialType('Discord'),
    Instagram: createSocialType('Instagram'),
    Telegram: createSocialType('Telegram'),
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