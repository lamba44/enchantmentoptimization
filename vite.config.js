import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";

const SITE_URL = "https://enchantmentoptimization.vercel.app";

const pages = {
    guide: {
        title: "Minecraft Anvil and Enchanting Guide | Too Expensive and Prior Work Penalty",
        description:
            'Learn how Minecraft anvils work: combining, repairing and renaming, the prior work penalty, and why you get "Too Expensive!" on Java and Bedrock.',
        body: `<main>
    <h1>Minecraft Anvil and Enchanting Guide</h1>
    <p>How anvils work in Minecraft, how prior work penalty makes every extra anvil use more expensive, and why you get "Too Expensive!" in Java Edition.</p>
    <h2>How anvils work in Minecraft</h2>
    <p>An anvil combines two items, repairs gear and renames items. Combining enchanted books and items costs experience levels, and the cost depends on the enchantments and on how many times the items have already been through an anvil.</p>
    <h2>What is prior work penalty?</h2>
    <p>Every time an item goes through an anvil, its prior work penalty roughly doubles, so each later step costs more. Combining items in a smart order keeps the penalty low.</p>
    <h2>Why "Too Expensive!" happens</h2>
    <p>In Java Edition, the anvil refuses any step that would cost 40 or more levels and shows "Too Expensive!".</p>
    <h2>How the enchantment optimizer works</h2>
    <p>The Minecraft Enchantment Optimizer tries different combining orders and shows the plan with the lowest level cost.</p>
    <p><a href="/">Open the enchantment optimizer</a></p>
</main>`,
    },
};

// Writes dist/<page>/index.html with that page's own <head> tags and starter text,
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
                )
                .replace(
                    /<!--seo-start-->[\s\S]*?<!--seo-end-->/,
                    () => `<!--seo-start-->${meta.body}<!--seo-end-->`,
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
