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
    createStack(Stack.MySQL, 2025, StackLevel.MIDDLE, true, true),
    createStack(Stack.MariaDB, 2025, StackLevel.JUNIOR),
    createStack(Stack.SQLite, 2025, StackLevel.JUNIOR),
    createStack(Stack.SQL, 2025, StackLevel.MIDDLE, true, true),
    createStack(Stack.Maven, 2024, StackLevel.MIDDLE),
    createStack(Stack.Gradle, 2025, StackLevel.JUNIOR),
    createStack(Stack.Git, 2024, StackLevel.MIDDLE, true, true),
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

function createProject(name, stacks, description, links = {}, options = {}) {
    return {
        name: name,
        stacks: stacks,
        description: description,
        links: links,
        badge: options.badge || null,
        closed: Boolean(options.closed),
    };
}

export const projects = {
    kinet: createProject(
        "Kinet Language & VM",
        [ Stack.CPlusPlus, Stack.Linux, Stack.Git ],
        [
            "Statically typed multi-paradigm programming language with a custom register-based virtual machine (kinet-vm), incremental GC, and *no-gc mode."
        ],
        {},
        { closed: true }
    ),
    sateisland: createProject(
        "SateIsland",
        [ Stack.CPlusPlus, Stack.Qt, Stack.Linux, Stack.Git ],
        [
            "Modular Wayland Dynamic Island & desktop shell for Niri with Catmull-Rom GLSL audio spectrum, MPRIS controls, launcher, and Matugen theming."
        ],
        { github: "https://github.com/ProGiple/SateIsland" },
        { badge: "Open Source" }
    ),
    audioflux: createProject(
        "AudioFlux",
        [ Stack.CPlusPlus, Stack.Qt, Stack.Linux, Stack.Git ],
        [
            "Real-time desktop audio-reactive music visualizer as a floating Wayland widget with Spotify, MPRIS, PulseAudio, and FFTW integration."
        ],
        { github: "https://github.com/ProGiple/AudioFlux" },
        { badge: "Open Source" }
    ),
    fluxflow: createProject(
        "FluxFlow",
        [ Stack.CPlusPlus, Stack.Qt, Stack.PostgreSQL, Stack.Redis, Stack.SQLite ],
        [
            "Cross-platform collaborative 2D infinite whiteboard desktop app (Miro-style) with real-time state sync and node linking."
        ],
        { github: "https://github.com/ProGiple/FluxFlow" },
        { badge: "Open Source" }
    ),
    desktoplyrics: createProject(
        "DesktopLyrics",
        [ Stack.CPlusPlus, Stack.Qt, Stack.Linux, Stack.Git ],
        [
            "Lightweight Linux desktop overlay for displaying synchronized song lyrics via MPRIS/D-Bus over Wayland."
        ],
        { github: "https://github.com/ProGiple/DesktopLyrics" },
        { badge: "Open Source" }
    ),
    fluxcava: createProject(
        "FluxCava",
        [ Stack.CPlusPlus, Stack.Linux, Stack.Git ],
        [
            "High-FPS terminal/native audio spectrum engine built in C++20 on PulseAudio and FFTW3 with -O3 native optimizations."
        ],
        {},
        { closed: true }
    ),
    archcalculator: createProject(
        "ArchCalculator CLI",
        [ Stack.CSharp, Stack.DotNet, Stack.Linux, Stack.Git ],
        [
            "Cross-platform C# console calculator with extended math functions and number base conversion, compiled into a single-file NativeAOT Linux binary."
        ],
        { github: "https://github.com/ProGiple/ArchCalculator" },
        { badge: "Open Source" }
    ),
    reposinstaller: createProject(
        "ReposInstaller",
        [ Stack.CSharp, Stack.DotNet, Stack.Git ],
        [
            "Interactive .NET CLI utility for querying, validating, and batch-installing project repositories with structured commands."
        ],
        {},
        { closed: true }
    ),
    soundMint: createProject(
        "SoundMint",
        [ Stack.Java, Stack.Maven, Stack.CSS, Stack.Git ],
        [
            "A JavaFX desktop player for local audio tracks and playlists with XML/CSS animated UI."
        ],
        { github: "https://github.com/ProGiple/SoundMint" },
        { badge: "Open Source" }
    ),
    portfolio: createProject(
        "ProGiple's Portfolio",
        [ Stack.HTML, Stack.SCSS, Stack.JavaScript, Stack.WebStorm, Stack.React, Stack.Vite ],
        [
            "A React SPA portfolio with animations, project documentation, and live GitHub analytics."
        ],
        { github: "https://github.com/ProGiple" },
        { badge: "Open Source" }
    ),
    lunamoon_site: createProject(
        "LunaMoon-Site",
        [ Stack.HTML, Stack.CSS, Stack.JavaScript, Stack.WebStorm, Stack.React, Stack.Vite ],
        [
            "An auto-donation website for accepting payments, written using the React framework."
        ],
        { github: "https://github.com/ProGiple/lunamoon-site" },
        { badge: "Open Source" }
    ),
    adminSystem: createProject(
        "Telegram Admin System",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.MySQL, Stack.SQL, Stack.Spring ],
        [
            "A project team management system via a Telegram bot powered by Spring."
        ],
        {},
        { closed: true }
    ),
    tgtodstransfer: createProject(
        "TGtoDsTransfer",
        [ Stack.Java, Stack.Maven, Stack.Git ],
        [
            "Java bridge service for forwarding and synchronizing messages/media between Telegram and Discord channels."
        ],
        {},
        { closed: true }
    ),
    cubehead_auction: createProject(
        "CubeHeadAuction",
        [ Stack.Java, Stack.Maven, Stack.MySQL, Stack.Redis, Stack.Git ],
        [
            "High-load trading auction house plugin with Caffeine/Redis caching, enchantment filters, and race-condition protection."
        ],
        {},
        { closed: true }
    ),
    cubehead_duels: createProject(
        "CubeHeadDuels & Practice",
        [ Stack.Java, Stack.Maven, Stack.MySQL, Stack.Yaml, Stack.Git ],
        [
            "Competitive 1v1-5v5 duels and practice arena system with private rooms, commissions, and bossbar match tracking."
        ],
        {},
        { closed: true }
    ),
    cubehead_boss: createProject(
        "CubeHeadBoss",
        [ Stack.Java, Stack.Maven, Stack.Yaml, Stack.Git ],
        [
            "Scheduled world boss encounter system with custom abilities, phase mechanics, and configurable spawn timetables."
        ],
        {},
        { closed: true }
    ),
    cubehead_cosmetics: createProject(
        "CubeHeadCosmetics",
        [ Stack.Java, Stack.Maven, Stack.MySQL, Stack.Yaml ],
        [
            "Player cosmetics engine managing titles, prefixes, chat styles, name colors, and ProtocolLib visual effects."
        ],
        {},
        { closed: true }
    ),
    cubehead_enderchest: createProject(
        "CubeHeadEnderChest",
        [ Stack.Java, Stack.Maven, Stack.MySQL, Stack.Yaml ],
        [
            "Expandable multi-page ender chest system with blacklist rules, dynamic slot pricing, and Vault/PlayerPoints integration."
        ],
        {},
        { closed: true }
    ),
    cubehead_items: createProject(
        "CubeHeadItems",
        [ Stack.Java, Stack.Maven, Stack.Yaml, Stack.Git ],
        [
            "Custom items framework with WorldGuard region checks, custom model skins, Bedrock (Floodgate) support, and visual cooldowns."
        ],
        {},
        { closed: true }
    ),
    cubehead_enchantments: createProject(
        "CubeHeadEnchantments",
        [ Stack.Java, Stack.Maven, Stack.Yaml, Stack.Git ],
        [
            "Custom multi-level enchantment engine (I-V) integrated with WorldGuard, custom items, and clan protections."
        ],
        {},
        { closed: true }
    ),
    cubehead_spawners: createProject(
        "CubeHeadSpawners",
        [ Stack.Java, Stack.Maven, Stack.Yaml, Stack.Git ],
        [
            "Upgradable mob spawner system with collectible spawner shards, property slots, and stat progression."
        ],
        {},
        { closed: true }
    ),
    cubehead_trialchamber: createProject(
        "CubeHeadTrialChamber",
        [ Stack.Java, Stack.Maven, Stack.Yaml, Stack.Git ],
        [
            "Wave-based Trial Chamber server event built on SateEvents with block regeneration, key mechanics, and dynamic scaling."
        ],
        {},
        { closed: true }
    ),
    cubehead_duoteams: createProject(
        "CubeHeadDuoTeams",
        [ Stack.Java, Stack.Maven, Stack.MySQL, Stack.SQL ],
        [
            "Team/party plugin with shared containers, PvP toggles, invite cooldowns, and MySQL persistence."
        ],
        {},
        { closed: true }
    ),
    cubehead_dailybonus: createProject(
        "CubeHeadDailyBonus",
        [ Stack.Java, Stack.Maven, Stack.MySQL, Stack.SQL ],
        [
            "Async MySQL-backed daily rewards system with separate Java and Bedrock (Floodgate) join delay handling."
        ],
        {},
        { closed: true }
    ),
    cubehead_gps: createProject(
        "CubeHeadGPS",
        [ Stack.Java, Stack.Maven, Stack.Yaml, Stack.Git ],
        [
            "In-game hologram waypoint navigator powered by DecentHolograms showing live distance to target coordinates."
        ],
        {},
        { closed: true }
    ),
    lunaclans: createProject(
        "LunaClans",
        [ Stack.Java, Stack.Maven, Stack.MySQL, Stack.Yaml ],
        [
            "Full-featured clan system with Vault, PacketEvents, PlaceholderAPI, WorldGuard, and SateChat integration."
        ],
        {},
        { closed: true }
    ),
    lunaspring: createProject(
        "LunaSpring",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.MySQL, Stack.SQL, Stack.Yaml ],
        [
            "Multi-purpose library for server plugin development with utilities, helper classes, and annotation-based development."
        ],
        { modrinth: "https://modrinth.com/user/progiple" },
        { badge: "Library" }
    ),
    dispersion: createProject(
        "Dispersion",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.SQL, Stack.MySQL ],
        [
            "Lightweight Java framework providing annotation-driven database management, scripting, and custom config file handling."
        ],
        { github: "https://github.com/ProGiple/Dispersion" },
        { badge: "Open Source" }
    ),
    sateevents: createProject(
        "SateEvents",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "Modular server events and world activities engine for Paper/Purpur with configurable phases, loot tables, and bossbar tracking."
        ],
        { github: "https://github.com/ProGiple/SateEvents" },
        { badge: "Open Source" }
    ),
    satevelocitytools: createProject(
        "SateVelocityTools",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "Utility suite for Velocity proxy servers providing cross-server routing, moderation, and administrative tools."
        ],
        { github: "https://github.com/ProGiple/SateVelocityTools" },
        { badge: "Open Source" }
    ),
    saterocket: createProject(
        "SateRocket",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "Space-themed interplanetary rocket travel plugin connecting custom planets with fuel and launch mechanics."
        ],
        { github: "https://github.com/ProGiple/SateRocket" },
        { badge: "Open Source" }
    ),
    satespacecargo: createProject(
        "SateSpaceCargo",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "Space cargo drop event plugin delivering orbital supply crates across custom planetary worlds."
        ],
        { github: "https://github.com/ProGiple/SateSpaceCargo" },
        { badge: "Open Source" }
    ),
    satecustomitems: createProject(
        "SateCustomItems",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "Modular custom items plugin with configurable attributes, abilities, and YAML-driven item definitions."
        ],
        { github: "https://github.com/ProGiple/SateCustomItems" },
        { badge: "Open Source" }
    ),
    sateenderchest2: createProject(
        "SateEnderChest2",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.MySQL, Stack.Yaml ],
        [
            "Second-generation expandable ender chest plugin with database persistence and permission-based slots."
        ],
        { github: "https://github.com/ProGiple/SateEnderChest2" },
        { badge: "Open Source" }
    ),
    satespawnerapi: createProject(
        "SateSpawnerAPI",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "Developer API for managing, tracking, and customizing mob spawner behavior on Paper/Spigot servers."
        ],
        { github: "https://github.com/ProGiple/SateSpawnerAPI" },
        { badge: "Open Source" }
    ),
    hotbed: createProject(
        "Hotbed",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "Custom mob spawner & container management plugin with YAML-driven spawn zones and GUI pages."
        ],
        { github: "https://github.com/ProGiple/Hotbed" },
        { badge: "Open Source" }
    ),
    sateschematics: createProject(
        "SateSchematics",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "Flexible library for loading and pasting custom structures using a YAML-based schematic format."
        ],
        { github: "https://github.com/ProGiple/SateSchematics" },
        { badge: "Open Source" }
    ),
    satemenus: createProject(
        "SateMenus",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "Custom plugin for game menus on a Minecraft server with a convenient in-game visual editor."
        ],
        { github: "https://github.com/ProGiple/SateMenus" },
        { badge: "Open Source" }
    ),
    satesafesapi: createProject(
        "SateSafesAPI",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "Lightweight library for creating and managing locked safes anywhere on the server."
        ],
        { github: "https://github.com/ProGiple/SateSafesAPI" },
        { badge: "Open Source" }
    ),
    sateshop: createProject(
        "SateShop",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml, Stack.SQL, Stack.MySQL ],
        [
            "Custom-written plugin for an in-game store with discounts, scheduled sales, and gift certificates."
        ],
        { github: "https://github.com/ProGiple/SateShop" },
        { badge: "Open Source" }
    ),
    sateshards: createProject(
        "SateShards",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml, Stack.SQL, Stack.MySQL ],
        [
            "Custom plugin adding armor and weapon upgrade shards applied through the smithing table."
        ],
        {},
        { badge: "Plugin" }
    ),
    saterino: createProject(
        "SateRINO",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml, Stack.SQL, Stack.MySQL ],
        [
            "Minecraft server plugin that adds a dynamic server-wide item buyer with quotas."
        ],
        { github: "https://github.com/ProGiple/SateRINO" },
        { badge: "Open Source" }
    ),
    sateplanet: createProject(
        "SatePlanet",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "Space-themed plugin adding custom planets with configurable gravity and radiation mechanics."
        ],
        { github: "https://github.com/ProGiple/SatePlanet" },
        { badge: "Open Source" }
    ),
    satechat: createProject(
        "SateChat",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "Multifunctional chat plugin allowing full management of game chat channels and moderation."
        ],
        { github: "https://github.com/ProGiple/SateChat" },
        { badge: "Open Source" }
    ),
    satewaips: createProject(
        "SateWaips",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml, Stack.SQL, Stack.MySQL ],
        [
            "Utility library with automated routines for performing fast, safe server wipes."
        ],
        {},
        { badge: "Library" }
    ),
    satejewels: createProject(
        "SateJewels",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml, Stack.SQL, Stack.MySQL ],
        [
            "Plugin library for creating additional server currency with async database support."
        ],
        { github: "https://github.com/ProGiple/SateJewels" },
        { badge: "Open Source" }
    ),
    satepillars: createProject(
        "SatePillars",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "Minigame plugin where players spawn on pillars in the void and receive a random item every 5 seconds."
        ],
        { github: "https://github.com/ProGiple/SatePillars" },
        { badge: "Open Source" }
    ),
}
