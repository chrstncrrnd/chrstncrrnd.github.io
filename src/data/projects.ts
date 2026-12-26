/** A few real lines from the project, shown at the top of its card. */
interface Snippet {
    file: string;
    lang: "rust" | "riscv" | "python" | "dart" | "lua";
    /** Keep to 6 lines of at most 40 characters so cards match and nothing is cut off. */
    code: string;
}

export interface Project {
    title: string;
    description: string;
    date_begin?: string;
    date_end?: string;
    link: string;
    tags: string[];
    snippet: Snippet;
}

const symDiff: Project = {
    title: "sym_diff",
    description:
        "A symbolic differentiation engine written in Rust. Uses Rust's metaprogramming system to generate differentiation rules based on declarative statements.",
    date_begin: "April",
    date_end: "August 2026",
    link: "https://github.com/chrstncrrnd/sym_diff",
    tags: ["Rust", "Metaprogramming", "Calculus", "Compilers"],
    snippet: {
        file: "diff.rs",
        lang: "rust",
        code: `gen_rule!(sine_rule;
  Expr::F(Func::Sin, arg),
  Some(arg_prime) = diff((*arg).clone())
  => prod!(arg_prime,
           Expr::F(Func::Cos, arg))
);`,
    },
};

const cOs: Project = {
    title: "C_OS",
    description:
        "Operating system for the RISC-V ISA. Uses Sv39 virtual paging. Currently under development :)",
    date_begin: "November 2026",
    date_end: "Ongoing",
    link: "https://github.com/chrstncrrnd/c_os",
    tags: ["OS", "C", "Embedded"],
    snippet: {
        file: "boot.S",
        lang: "riscv",
        code: `.section .text.boot
.balign 4
.global boot
boot:
  lla sp, __stack_top
  j kernel_main`,
    },
};

const e2eeChat: Project = {
    title: "E2EE Chat",
    description:
        "End-to-end encrypted real-time chat app. Using a TLS-inspired key exchange and packet protocol.",
    date_begin: "October 2025",
    date_end: "January 2026",
    link: "https://github.com/chrstncrrnd/E2EE-Chat",
    tags: ["Cryptography", "Python", "Sockets"],
    snippet: {
        file: "key_exchange.py",
        lang: "python",
        code: `shared_key = private_key.exchange(
    server_public_key)
derived_key = HKDF(
    algorithm=hashes.SHA256(),
    length=16, salt=None, info=None
).derive(shared_key)`,
    },
};

const groupApp: Project = {
    title: "Group app",
    description: "Social network built around the friend group.",
    date_begin: "March 2023",
    date_end: "October 2024",
    link: "https://github.com/chrstncrrnd/group_app",
    tags: ["Dart", "Flutter", "Firebase"],
    snippet: {
        file: "group.dart",
        lang: "dart",
        code: `FirebaseFirestore.instance
    .collection("groups")
    .doc(id)
    .snapshots()
    .map((event) => Group.fromJson(
        json: event.data()!, id: id));`,
    },
};

const tpWord: Project = {
    title: "tp-word.nvim",
    description:
        "A Neovim plugin that overlays two-letter labels on visible words so you can jump straight to any one.",
    link: "https://github.com/chrstncrrnd/tp-word.nvim",
    tags: ["Neovim", "Lua", "Developer Tools"],
    snippet: {
        file: "core.lua",
        lang: "lua",
        code: `vim.api.nvim_buf_set_extmark(
  0, ns, row, 0, {
    virt_text = {
      { prefix, "TpWordLabel" } },
    virt_text_win_col = col,
  })`,
    },
};

export const featuredProjects = [symDiff, cOs, e2eeChat, groupApp];

export const projects = [...featuredProjects, tpWord];
