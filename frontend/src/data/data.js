import {Stack, StackLevel, SocialType} from "@data/static.jsx";

const createStack = (name, startYear, level, inActiveLearning = false, isMain = false) => ({
    stack: name,
    startYear: startYear,
    level: level,
    inActiveLearning: inActiveLearning,
    isMain: isMain
})

export const myStacks = [
    createStack(Stack.HTML, 2018, StackLevel.MIDDLE, true),
    createStack(Stack.CSS, 2020, StackLevel.MIDDLE, true),
    createStack(Stack.JavaScript, 2023, StackLevel.JUNIOR, true),
    createStack(Stack.Java, 2024, StackLevel.MIDDLE, true, true),
    createStack(Stack.CSharp, 2025, StackLevel.JUNIOR, true),
    createStack(Stack.CPlusPlus, 2025, StackLevel.MIDDLE, true),
    createStack(Stack.Python, 2022, StackLevel.JUNIOR),
    createStack(Stack.Yaml, 2024, StackLevel.SENIOR),
    createStack(Stack.Vite, 2023, StackLevel.MIDDLE, true),
    createStack(Stack.Unity, 2022, StackLevel.JUNIOR),
    createStack(Stack.Ubuntu, 2025, StackLevel.JUNIOR),
    createStack(Stack.Trello, 2025, StackLevel.MIDDLE, true),
    createStack(Stack.SQLite, 2025, StackLevel.NEWBIE),
    createStack(Stack.Spring, 2025, StackLevel.JUNIOR),
    createStack(Stack.Maven, 2024, StackLevel.MIDDLE),
    createStack(Stack.React, 2023, StackLevel.MIDDLE, true),
    createStack(Stack.Gradle, 2025, StackLevel.NEWBIE),
    createStack(Stack.Kotlin, 2026, StackLevel.NEWBIE),
    createStack(Stack.MySQL, 2025, StackLevel.JUNIOR),
    createStack(Stack.SQL, 2025, StackLevel.JUNIOR),
    createStack(Stack.MariaDB, 2025, StackLevel.JUNIOR),
    createStack(Stack.Git, 2024, StackLevel.MIDDLE),
    createStack(Stack.Node, 2025, StackLevel.NEWBIE)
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
    description: [
        `${age} years old. Java developer`
    ],
    links: [
        { type: SocialType.GitHub, url: 'https://github.com/ProGiple' },
        { type: SocialType.Youtube, url: 'https://youtube.com/@progiple' },
        { type: SocialType.Twitch, url: 'https://twitch.com/prog1ple' },
        { type: SocialType.Telegram, url: 'https://t.me/progiple' },
        { type: SocialType.Discord, url: 'https://discord.gg/sEpqydtxBC' },
    ]
}

function createProject(name, stacks, description) {
    return { name: name, stacks: stacks, description: description };
}

export const projects = {
    soundMint: createProject(
        "SoundMint",
        [ Stack.Java, Stack.Maven, Stack.CSS, Stack.Git ],
        [
            "A Java application for playing tracks, sorting them into playlists, and managing them."
        ]),
    portfolio: createProject(
        "ProGiple's Portfolio",
        [ Stack.HTML, Stack.CSS, Stack.JavaScript, Stack.WebStorm, Stack.React, Stack.Vite ],
        [
            "A React website with personal information, work experience, and projects."
        ]),
    lunamoon_site: createProject(
        "LunaMoon-Site",
        [ Stack.HTML, Stack.CSS, Stack.JavaScript, Stack.WebStorm, Stack.React, Stack.Vite ],
        [
            "An auto-donation website for accepting payments, written using the React framework."
        ]),
    adminSystem: createProject(
        "Telegram Admin System",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.MySQL, Stack.SQL, Stack.Spring ],
        [
            "A convenient project team management system via a Telegram bot powered by Spring."
        ]),
    lunaspring: createProject(
        "LunaSpring",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.MySQL, Stack.SQL, Stack.Yaml ],
        [
            "A convenient and easy-to-use library for working with Bukkit Minecraft"
        ]),
    sateevents: createProject(
        "SateEvents",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "A very convenient and useful library for creating custom events on a Minecraft server."
        ]),
    sateschematics: createProject(
        "SateSchematics",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "A more convenient and flexible library for working with the new schematic format via YAML"
        ]),
    satemenus: createProject(
        "SateMenus",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "A custom plugin for game menus on your Minecraft server with a convenient in-game editor."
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
            "A custom plugin for a Minecraft server that adds armor and weapon upgrade shards to weapons, applied through the archer's table."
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
            "A plugin that adds the ability to create planets and add gravity and radiation to them."
        ]),
    satechat: createProject(
        "SateChat",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "A multifunctional chat plugin that allows you to fully manage your game chat."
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
            "A plugin library for a Minecraft server for creating additional currency on a server that supports databases."
        ]),
    dispersion: createProject(
        "Dispersion",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.SQL, Stack.MySQL ],
        [
            "A mid-range library that provides basic database management capabilities through annotations, various scripts, and the creation and reading of custom files."
        ]),
    satepillars: createProject(
        "SatePillars",
        [ Stack.Java, Stack.Maven, Stack.Git, Stack.Yaml ],
        [
            "A plugin for a minigame inside a Minecraft server where players spawn on pillars in the void and must win, receiving a random item every 5 seconds."
        ]),
}