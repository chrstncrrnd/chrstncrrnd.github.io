import type { ImageMetadata } from "astro";
import cOsThumb from "../assets/c_os_thumb.png";
import e2eeThumb from "../assets/e2ee_thumb.png";
import groupAppThumb from "../assets/group_app_thumb.png";
import symDiffThumb from "../assets/sym_diff_thumb.png";

export interface Project {
    title: string;
    description: string;
    date_begin?: string;
    date_end?: string;
    image?: ImageMetadata;
    link: string;
    tags: string[];
}

const symDiff: Project = {
    title: "sym_diff",
    description:
        "A symbolic differentiation engine written in Rust. Uses Rust's metaprogramming system to generate differentiation rules based on declarative statements.",
    date_begin: "April",
    date_end: "August 2026",
    image: symDiffThumb,
    link: "https://github.com/chrstncrrnd/sym_diff",
    tags: ["Rust", "Metaprogramming", "Calculus", "Compilers"],
};

const cOs: Project = {
    title: "C_OS",
    description:
        "Operating system for the RISC-V ISA. Uses Sv39 virtual paging. Currently under development :)",
    date_begin: "November 2026",
    date_end: "Ongoing",
    image: cOsThumb,
    link: "https://github.com/chrstncrrnd/c_os",
    tags: ["OS", "C", "Embedded"],
};

const e2eeChat: Project = {
    title: "E2EE Chat",
    description:
        "End-to-end encrypted real-time chat app. Using a TLS-inspired key exchange and packet protocol.",
    date_begin: "October 2025",
    date_end: "January 2026",
    image: e2eeThumb,
    link: "https://github.com/chrstncrrnd/E2EE-Chat",
    tags: ["Cryptography", "Python", "Sockets"],
};

const groupApp: Project = {
    title: "Group app",
    description: "Social network built around the friend group.",
    date_begin: "March 2023",
    date_end: "October 2024",
    image: groupAppThumb,
    link: "https://github.com/chrstncrrnd/group_app",
    tags: ["Dart", "Flutter", "Firebase"],
};

const tpWord: Project = {
    title: "tp-word.nvim",
    description:
        "A Neovim plugin that overlays two-letter labels on visible words so you can jump straight to any one.",
    link: "https://github.com/chrstncrrnd/tp-word.nvim",
    tags: ["Neovim", "Lua", "Developer Tools"],
};

export const featuredProjects = [symDiff, cOs, e2eeChat, groupApp];

export const projects = [...featuredProjects, tpWord];
