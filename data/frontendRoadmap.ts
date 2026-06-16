export interface RoadmapItem {
    title: string;
    link?: string;
    children?: RoadmapItem[];
}

export const frontendRoadmap: RoadmapItem[] = [
    {
        title: "Internet",
        link: "https://en.wikipedia.org/wiki/Internet",
        children: [
            { title: "How does the internet work", link: "https://www.youtube.com/watch?v=7_LPdttKXPc" },
            { title: "What is HTTP?", link: "https://cs.fyi/guide/http-in-depth" },
            { title: "What is domain name?", link: "https://www.youtube.com/watch?v=lMHzpBwPuG8" },
            { title: "What is hosting?", link: "https://www.namecheap.com/guru-guides/what-is-web-hosting/" },
            { title: "DNS and how it works?", link: "https://www.youtube.com/watch?v=Wj0od2ag5sk" },
            { title: "Browsers and how they work?", link: "https://www.youtube.com/watch?v=5rLFYtXHo9s" },
        ]
    },
    {
        title: "HTML",
        link: "https://www.youtube.com/watch?v=mJgBOIoGihA"
    },
    {
        title: "CSS",
        link: "https://www.youtube.com/watch?v=n4R2E7O-Ngo"
    },
    {
        title: "JavaScript",
        link: "https://youtu.be/EerdGm-ehJQ?si=FQ5ImP6tNpiAV1nY"
    },
    {
        title: "Version Control Systems",
        link: "https://www.youtube.com/watch?v=IeXhYROClZk",
        children: [
            { title: "Git", link: "https://www.youtube.com/watch?v=SWYqp7iY_Tc" }
        ]
    },
    {
        title: "VCS Hosting",
        link: "https://github.com/",
        children: [
            { title: "GitHub", link: "https://www.youtube.com/watch?v=w3jLJU7DT5E" },
            { title: "GitLab", link: "https://thenewstack.io/development-connect-git-to-gitlab-for-small-projects/" }
        ]
    },
    {
        title: "Package Managers",
        children: [
            { title: "npm", link: "https://www.youtube.com/watch?v=2V1UUhBJ62Y" },
            { title: "pnpm", link: "https://www.youtube.com/watch?v=MvbReZDSKHI" },
            { title: "yarn", link: "https://www.youtube.com/watch?v=g9_6KmiBISk" }
        ]
    },
    {
        title: "CSS Frameworks",
        link: "https://moderncss.dev/",
        children: [
            { title: "Tailwind", link: "https://www.youtube.com/watch?v=lCxcTsOHrjo" }
        ]
    },
    {
        title: "Learn a Framework",
        link: "https://www.youtube.com/watch?v=466U-2D86bc",
        children: [
            { title: "React", link: "https://www.youtube.com/watch?v=Bvwq_S0n2pk" },
            { title: "Angular", link: "https://www.youtube.com/watch?v=3qBXWUpoPHo" }
        ]
    },
    {
        title: "Linter & Formatter",
        link: "https://www.testim.io/blog/what-is-a-linter-heres-a-definition-and-quick-start-guide/",
        children: [
            { title: "Biome", link: "https://www.youtube.com/watch?v=lEkXbneUnWg" },
            { title: "Prettier", link: "https://www.youtube.com/watch?v=DqfQ4DPnRqI" }
        ]
    },
    {
        title: "Module Bundlers",
        link: "https://www.youtube.com/watch?v=5IG4UmULyoA",
        children: [
            { title: "Vite", link: "https://www.youtube.com/watch?v=LQQ3CR2JTX8&feature=youtu.be" }
        ]
    },
    {
        title: "Testing",
        link: "https://www.youtube.com/watch?v=l3qjQpYBR8c",
        children: [
            { title: "Vitest", link: "https://www.youtube.com/watch?v=snCLQmINqCU" }
        ]
    },
    {
        title: "Auth Strategies",
        link: "https://roadmap.sh/guides/basic-authentication"
    },
    {
        title: "Web APIs",
        link: "https://www.youtube.com/watch?v=_7rT-ixivWU"
    },
    {
        title: "Web Security",
        link: "https://www.youtube.com/playlist?list=PLH8n_ayg-60J9i3nsLybper-DR3zJw6Z5",
        children: [
            { title: "HTTPS", link: "https://www.youtube.com/watch?v=hExRDVZHhig" }
        ]
    },
    {
        title: "SSR (Server-Side Rendering)",
        link: "https://www.youtube.com/watch?v=ObrSuDYMl1s",
        children: [
            { title: "Next.js", link: "https://www.youtube.com/watch?v=1WmNXEVia8I&feature=youtu.be" }
        ]
    },
    {
        title: "SSG (Static Site Generators)",
        link: "https://www.youtube.com/watch?v=Qms4k6y7OgI",
        children: [
            { title: "Astro", link: "https://www.youtube.com/watch?v=e-hTm5VmofI" }
        ]
    },
    {
        title: "Type Checkers",
        link: "https://finchtrade.com/glossary/type-checking",
        children: [
            { title: "TypeScript", link: "https://www.youtube.com/watch?v=30LWjhZzg50" }
        ]
    },
    {
        title: "Design Systems",
        link: "https://www.youtube.com/watch?v=YLo6g58vUm0"
    },
    {
        title: "Deployment",
        link: "https://www.youtube.com/watch?v=NBrQp6-721c",
        children: [
            { title: "GitHub Pages", link: "https://www.youtube.com/watch?v=o5g-lUuFgpg" },
            { title: "Cloudflare", link: "https://www.youtube.com/watch?v=XHvmX3FhTwU" },
            { title: "Netlify", link: "https://www.youtube.com/watch?v=6pEVhH37xQE&list=PLzlG0L9jlhEPMR8haUPkxj2hJ_3jh5qa6" }
        ]
    },
    {
        title: "Performance",
        link: "https://www.youtube.com/watch?v=0fONene3OIA",
        children: [
            { title: "Lighthouse", link: "https://www.youtube.com/watch?v=VyaHwvPWuZU" },
            { title: "DevTools Usage", link: "https://www.youtube.com/watch?v=2CC0fugc_2o" }
        ]
    },
    {
        title: "Accessibility",
        link: "https://www.youtube.com/playlist?list=PLNYkxOF6rcICWx0C9LVWWVqvHlYJyqw7g"
    },
    {
        title: "Web Components",
        link: "https://www.youtube.com/watch?v=PCWaFLy3VUo",
        children: [
            { title: "Custom Elements", link: "https://www.youtube.com/watch?v=1GT35DSdZbI" },
            { title: "Shadow DOM", link: "https://www.youtube.com/watch?si=2cw36PNSgFTcNHWx&v=7Tok22qxPzQ&feature=youtu.be" }
        ]
    },
    {
        title: "GraphQL",
        link: "https://www.youtube.com/watch?v=ed8SzALpx1Q",
        children: [
            { title: "Apollo", link: "https://www.apollographql.com/" }
        ]
    },
    {
        title: "PWAs (Progressive Web Apps)",
        link: "http://youtube.com/watch?v=3ODP6tTpjqA"
    }
];
