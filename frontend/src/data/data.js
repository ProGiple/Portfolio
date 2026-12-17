import { Stack, StackLevel, SocialType } from "@data/static.jsx";

const createStack = (name, startYear, level, inActiveLearning = false, isMain = false) => ({
    stack: name,
    startYear: startYear,
    level: level,
    inActiveLearning: inActiveLearning,
    isMain: isMain
})

export const myStacks = [
    createStack(Stack.Java, 2024, StackLevel.MIDDLE, true, true),
    createStack(Stack.React, 2023, StackLevel.MIDDLE, true, true),
    createStack(Stack.Spring, 2025, StackLevel.MIDDLE, true),
    createStack(Stack.Hibernate, 2025, StackLevel.MIDDLE, true),
    createStack(Stack.JUnit, 2025, StackLevel.MIDDLE, true),
    createStack(Stack.CPlusPlus, 2025, StackLevel.MIDDLE, true),
    createStack(Stack.Qt, 2025, StackLevel.MIDDLE, true),
    createStack(Stack.PostgreSQL, 2025, StackLevel.MIDDLE, true),
    createStack(Stack.Redis, 2026, StackLevel.MIDDLE, true),
    createStack(Stack.TypeScript, 2024, StackLevel.JUNIOR, true),
    createStack(Stack.JavaScript, 2023, StackLevel.MIDDLE, true),
    createStack(Stack.Kotlin, 2026, StackLevel.JUNIOR, true),
    createStack(Stack.CSharp, 2025, StackLevel.JUNIOR, true),
    createStack(Stack.DotNet, 2026, StackLevel.JUNIOR, true),
    createStack(Stack.Docker, 2025, StackLevel.JUNIOR, true),
    createStack(Stack.Kubernetes, 2026, StackLevel.NEWBIE, true),
    createStack(Stack.Linux, 2024, StackLevel.MIDDLE, true),
    createStack(Stack.Bash, 2024, StackLevel.JUNIOR),
    createStack(Stack.HTML, 2018, StackLevel.MIDDLE),
    createStack(Stack.CSS, 2020, StackLevel.MIDDLE),
    createStack(Stack.SCSS, 2024, StackLevel.MIDDLE),
    createStack(Stack.TailwindCSS, 2025, StackLevel.JUNIOR),
    createStack(Stack.Vite, 2023, StackLevel.MIDDLE),
    createStack(Stack.Node, 2025, StackLevel.JUNIOR),
    createStack(Stack.MySQL, 2025, StackLevel.MIDDLE),
    createStack(Stack.MariaDB, 2025, StackLevel.JUNIOR),
    createStack(Stack.SQLite, 2025, StackLevel.JUNIOR),
    createStack(Stack.SQL, 2025, StackLevel.MIDDLE),
    createStack(Stack.Maven, 2024, StackLevel.MIDDLE),
    createStack(Stack.Gradle, 2025, StackLevel.JUNIOR),
    createStack(Stack.Git, 2024, StackLevel.MIDDLE),
    createStack(Stack.Yaml, 2024, StackLevel.SENIOR),
    createStack(Stack.Jira, 2026, StackLevel.MIDDLE),
    createStack(Stack.Trello, 2025, StackLevel.MIDDLE),
    createStack(Stack.Unity, 2022, StackLevel.JUNIOR),
    createStack(Stack.Python, 2022, StackLevel.JUNIOR),
]

function calculateAge(birthDate) {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    return age;
}

const age = calculateAge(new Date('2009-05-09'));

export const profile = {
    logos: [
        "profile_logo1.png",
        "profile_logo2.jpg",
        "profile_logo3.png",
    ],
    names: [
        "Vladislav",
        "Владислав",
        "ProGiple"
    ],
    age: age,
    location: "Minsk, Belarus",
    availability: "Open to on-site, hybrid & remote",
    email: "ghosthostgtop@gmail.com",
    resumeUrl: "/resume-en.pdf",
    description: [
        `${age} years old · Backend / Fullstack Developer (Java / React)`
    ],
    links: [
        { type: SocialType.GitHub, url: 'https://github.com/ProGiple' },
        { type: SocialType.LinkedIn, url: 'https://www.linkedin.com/in/vladislav-snytko-4b3321428' },
        { type: SocialType.Telegram, url: 'https://t.me/progiple' },
        { type: SocialType.Discord, url: 'https://discord.gg/sEpqydtxBC' },
        { type: SocialType.Modrinth, url: 'https://modrinth.com/user/progiple' },
        { type: SocialType.Youtube, url: 'https://youtube.com/@progiple' },
        { type: SocialType.Twitch, url: 'https://www.twitch.tv/prog1ple' },
        { type: SocialType.Email, url: 'mailto:ghosthostgtop@gmail.com' },
    ]
}

export const experience = [
    {
        role: "Java Developer / QA Engineer",
        company: "High-Load Gaming Project (Commercial)",
        period: "Jan 2026 – Nov 2026",
        summary: "High-load multiplayer Minecraft server with a microservices backend architecture on Java 21 (Leaf/Paper).",
        highlights: [
            "Designed and implemented 20+ core modules (CubeHead / Sate): auction house, duels, clans, expandable ender chest, cosmetics, and custom bosses.",
            "Built an internal ecosystem library (Reflection API & annotations), a Hibernate/JPA ORM wrapper, and an extensible scheduled events framework.",
            "Configured PostgreSQL/MySQL + Redis (Redisson) + Caffeine distributed caching and ran JUnit 5 & load tests with spark profiler to fix race conditions and memory leaks."
        ]
    },
    {
        role: "Java / Frontend Developer",
        company: "Freelance (Commercial)",
        period: "Sep 2024 – Dec 2025",
        summary: "End-to-end custom plugin engineering, server infrastructure, bots, and React web apps for clients.",
        highlights: [
            "Built 90+ custom plugins to order and 3 complete server setups (Bukkit/Spigot/Paper/Purpur, Velocity/BungeeCord) deployed to VDS via SSH/SFTP.",
            "Created Telegram and Discord bots for community and service automation.",
            "Developed React websites and web apps, including an online store with automated donations and a personal portfolio."
        ]
    },
    {
        role: "Java Developer / System Administrator",
        company: "Personal Gaming Project",
        period: "Dec 2023 – Sep 2024",
        summary: "Founded, deployed, and maintained a multiplayer server from scratch on Linux VDS.",
        highlights: [
            "Kept production stable across 10 wipes and 8 major content updates.",
            "Wrote ~25 space-themed plugins (storage systems, interplanetary travel, radiation mechanics) and built a web store."
        ]
    }
]

export const achievements = [
    {
        title: "Belarusian State Academy of Communications (BSAC)",
        meta: "Minsk · 3rd-year student (in progress)",
        description: "Software Testing specialization — unit, integration, system, regression, and stress testing."
    },
    {
        title: "ICPC Qualification 2026 — Quarterfinalist",
        meta: "29th Belarusian Team Programming Championship",
        description: "Competitive programming in Java (fast I/O, graphs/BFS, binary search on answer, two pointers, modular arithmetic)."
    },
    {
        title: "\"Top Student of the Year\" Award (2026)",
        meta: "Laureate",
        description: "Recognized for strong academic performance and engineering results."
    },
    {
        title: "District Olympiad in CS & Programming (2025)",
        meta: "2nd Degree Diploma",
        description: "Awarded for algorithmic problem solving and software implementation."
    }
]

function createProject(name, stacks, description, links = {}, badge = null) {
    return { name: name, stacks: stacks, description: description, links: links, badge: badge };
}

export const projects = {
    sateisland: createProject(
        "SateIsland",
        [ Stack.CPlusPlus, Stack.Qt, Stack.Linux, Stack.Git ],
        [
            "Modular Wayland Dynamic Island & desktop shell for Niri with Catmull-Rom GLSL audio spectrum, MPRIS controls, launcher, and Matugen theming."
        ],
        { github: "https://github.com/ProGiple/SateIsland" },
        "Featured"
    ),
    audioflux: createProject(
        "AudioFlux",
        [ Stack.CPlusPlus, Stack.Qt, Stack.Linux, Stack.Git ],
        [
            "Real-time desktop audio-reactive music visualizer as a floating Wayland widget with Spotify, MPRIS, PulseAudio, and FFTW integration."
        ],
        { github: "https://github.com/ProGiple/AudioFlux" },
        "Open Source"
    ),
    fluxflow: createProject(
        "FluxFlow",
        [ Stack.CPlusPlus, Stack.Qt, Stack.PostgreSQL, Stack.Redis, Stack.SQLite ],
        [
            "Cross-platform collaborative 2D infinite whiteboard desktop app (Miro-style) with real-time state sync and node linking."
        ],
        { github: "https://github.com/ProGiple/FluxFlow" },
        "Featured"
    ),
    archcalculator: createProject(
        "ArchCalculator CLI",
        [ Stack.CSharp, Stack.DotNet, Stack.Linux, Stack.Git ],
        [
            "Cross-platform C# console calculator with extended math functions and number base conversion, compiled into a single-file NativeAOT Linux binary."
        ],
        {},
        "CLI"
    ),
    soundMint: createProject(
        "SoundMint",
        [ Stack.Java, Stack.Maven, Stack.CSS, Stack.Git ],
        [
            "A JavaFX desktop player for local audio tracks and playlists with XML/CSS animated UI."
        ],
        {},
        "Desktop"
    ),
    portfolio: createProject(
        "ProGiple's Portfolio",
        [ Stack.HTML, Stack.SCSS, Stack.JavaScript, Stack.WebStorm, Stack.React, Stack.Vite ],
        [
            "A React SPA portfolio with animations, project documentation, and GitHub stats widgets."
        ],
        { github: "https://github.com/ProGiple" },
        "Web"
    ),
    lunamoon_site: createProject(
        "LunaMoon-Site",
        [ Stack.HTML, Stack.CSS, Stack.JavaScript, Stack.WebStorm, Stack.React, Stack.Vite ],
        [
            "An auto-donation website for accepting payments, written using the React framework."
        ],
        {},
        "Commercial"
    ),
    adminSystem: createProject(
        "Telegram Admin System",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.MySQL, Stack.SQL, Stack.Spring ],
        [
            "A project team management system via a Telegram bot powered by Spring."
        ],
        {},
        "Backend"
    ),
    lunaspring: createProject(
        "LunaSpring",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.MySQL, Stack.SQL, Stack.Yaml ],
        [
            "Multi-purpose library for server plugin development with utilities, helper classes, and annotation-based development."
        ],
        { modrinth: "https://modrinth.com/user/progiple" },
        "Library"
    ),
    sateevents: createProject(
        "SateEvents",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "Modular server events and world activities engine for Paper/Purpur with configurable phases, loot tables, and bossbar tracking."
        ],
        { github: "https://github.com/ProGiple/SateEvents" },
        "Open Source"
    ),
    sateschematics: createProject(
        "SateSchematics",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "A more convenient and flexible library for working with the new schematic format via YAML."
        ]),
    satemenus: createProject(
        "SateMenus",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "A custom plugin for game menus on a Minecraft server with a convenient in-game editor."
        ]),
    satesafesapi: createProject(
        "SateSafesAPI",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "A small library for creating locked safes anywhere on the server."
        ]),
    sateshop: createProject(
        "SateShop",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml, Stack.SQL, Stack.MySQL ],
        [
            "A custom-written plugin for a game store with discounts, sales, and gift certificates."
        ]),
    sateshards: createProject(
        "SateShards",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml, Stack.SQL, Stack.MySQL ],
        [
            "A custom plugin for a Minecraft server that adds armor and weapon upgrade shards, applied through the smithing table."
        ]),
    saterino: createProject(
        "SateRINO",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml, Stack.SQL, Stack.MySQL ],
        [
            "A Minecraft server plugin that adds a server-wide item buyer."
        ]),
    sateplanet: createProject(
        "SatePlanet",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "A plugin that adds the ability to create planets and configure gravity and radiation mechanics."
        ]),
    satechat: createProject(
        "SateChat",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "A multifunctional chat plugin that allows full management of game chat."
        ]),
    satewaips: createProject(
        "SateWaips",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml, Stack.SQL, Stack.MySQL ],
        [
            "A small library with useful functionality for performing quick server wipes."
        ]),
    satejewels: createProject(
        "SateJewels",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml, Stack.SQL, Stack.MySQL ],
        [
            "A plugin library for creating additional server currency with database support."
        ]),
    dispersion: createProject(
        "Dispersion",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.SQL, Stack.MySQL ],
        [
            "A mid-range library that provides annotation-driven database management, scripting, and custom config file handling."
        ]),
    satepillars: createProject(
        "SatePillars",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "A minigame plugin where players spawn on pillars in the void and receive a random item every 5 seconds."
        ]),
}
