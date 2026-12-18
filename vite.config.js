import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";

// Must match the address used in index.html (change both if you get a custom domain)
const SITE_URL = "https://enchantmentoptimization.vercel.app";

// Pages that need their own title, description and canonical link.
// To add a page later, add an entry here and a <Route> in Routes.jsx.
const pages = {
    guide: {
        title: "Minecraft Anvil and Enchanting Guide | Too Expensive and Prior Work Penalty",
        description:
            'Learn how Minecraft anvils work: combining, repairing and renaming, the prior work penalty, and why you get "Too Expensive!" on Java and Bedrock.',
    },
};

// Writes dist/<page>/index.html with that page's own <head> tags,
// so search engines see the right canonical link before any JavaScript runs.
const perPageHtml = () => ({
    name: "per-page-html",
    apply: "build",
    closeBundle() {
        const dist = path.resolve("dist");
        const home = fs.readFileSync(path.join(dist, "index.html"), "utf8");

        for (const [route, meta] of Object.entries(pages)) {
            const url = `${SITE_URL}/${route}`;
            const esc = (text) =>
                text
                    .replace(/&/g, "&amp;")
                    .replace(/"/g, "&quot;")
                    .replace(/</g, "&lt;");
            const setContent = (html, attr, value) =>
                html.replace(
                    new RegExp(`(${attr}\\s+content=")[^"]*(")`),
                    (_, a, b) => a + esc(value) + b,
                );

            let html = home
                .replace(
                    /<title>[\s\S]*?<\/title>/,
                    `<title>${esc(meta.title)}</title>`,
                )
                .replaceAll(`"${SITE_URL}/"`, `"${url}"`)
                .replace(
                    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
                    "",
                );

            html = setContent(html, 'name="description"', meta.description);
            html = setContent(html, 'property="og:title"', meta.title);
            html = setContent(
                html,
                'property="og:description"',
                meta.description,
            );
            html = setContent(html, 'name="twitter:title"', meta.title);
            html = setContent(
                html,
                'name="twitter:description"',
                meta.description,
            );

            fs.mkdirSync(path.join(dist, route), { recursive: true });
            fs.writeFileSync(path.join(dist, route, "index.html"), html);
        }
    },
});

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), perPageHtml()],
});
