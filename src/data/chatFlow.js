export const chatFlow = {
    welcome: {
        bot: "Hi! 👋 I'm here to help you learn more about Marianna's work and services.\n\nWhat would you like to know?",
        options: [
            { text: "What services do you offer?", next: "services" },
            { text: "How does the process work?", next: "process" },
            { text: "What's your experience?", next: "experience" },
            { text: "How do I get in touch?", next: "contact" }
        ]
    },

    services: {
        bot: "Marianna offers three support packages depending on what your team needs:\n\n• Ops Sprint (1 month)\n• Building the Foundations (3 months)\n• Fractional Project Manager (ongoing, monthly)\n\nWant to know more about any of them?",
        options: [
            { text: "Ops Sprint", next: "service1" },
            { text: "Building the Foundations", next: "service2" },
            { text: "Fractional Project Manager", next: "service3" },
            { text: "← Back", next: "welcome" }
        ]
    },

    service1: {
        bot: "Ops Sprint (1 month) is a short, agile kick-off for teams that want results fast — Marianna maps how work really flows, sets up the essentials and leaves a clear plan for what comes next.\n\nIncludes: workflow & bottleneck diagnosis, task board & priorities, core team rituals, and a roadmap with next steps.",
        options: [
            { text: "Book a call to discuss", next: "book" },
            { text: "← See other services", next: "services" },
            { text: "← Start over", next: "welcome" }
        ]
    },

    service2: {
        bot: "Building the Foundations (3 months) is for teams ready to build structure that lasts — Marianna designs the workflows, documentation and communication rhythms, and works alongside the team until they become habit.\n\nIncludes: workflow design & documentation, tools & task tracking setup, communication & meeting rhythms, and team training & handover.",
        options: [
            { text: "Book a call to discuss", next: "book" },
            { text: "← See other services", next: "services" },
            { text: "← Start over", next: "welcome" }
        ]
    },

    service3: {
        bot: "Fractional Project Manager (ongoing, monthly) puts Marianna inside your team for a set number of days a month, without the cost of a full-time hire — leading delivery, keeping priorities aligned and improving the system as you grow.\n\nIncludes: project delivery & follow-up, planning & prioritization, status reporting for leadership, and continuous improvement.",
        options: [
            { text: "Book a call to discuss", next: "book" },
            { text: "← See other services", next: "services" },
            { text: "← Start over", next: "welcome" }
        ]
    },

    process: {
        bot: "It works in steps, and you can join at the one that fits you:\n\n01 → Discovery Call — we talk about where things stand and what's creating friction.\n\n02 → Diagnose (Ops Sprint, 1 month) — mapping workflows, ownership and risks, and setting up the essentials.\n\n03 → Build (Building the Foundations, 3 months) — designing workflows, documentation and team rhythms until they stick.\n\n04 → Lead (Fractional PM, ongoing) — Marianna stays embedded as your project manager while you lead the vision.",
        options: [
            { text: "Book a discovery call", next: "book" },
            { text: "← Back", next: "welcome" }
        ]
    },

    experience: {
        bot: "Marianna has 6 years of experience in tech, 3 of them as a project manager, after starting in UX and product ownership.\n\nKey projects:\n• Fund Raisin — PM for a Web3 fundraising platform.\n• red·bridge — PM for a Zcash ↔ Avalanche blockchain bridge.\n\nShe's CAPM certified, and an active member and volunteer of the PMI Barcelona Chapter.",
        options: [
            { text: "Tell me about Fund Raisin", next: "exp_fr" },
            { text: "Tell me about red·bridge", next: "exp_rb" },
            { text: "← Back", next: "welcome" }
        ]
    },

    exp_fr: {
        bot: "Fund Raisin is a fundraising platform where creators launch campaigns and offer digital art as rewards for supporters.\n\nMarianna took over day-to-day project management from the CEO, who could then focus on the product vision. She coordinated a 10-person multicultural remote team through two years of sprints to the MVP, cleared blockers and flagged risks early.",
        options: [
            { text: "← Back to experience", next: "experience" },
            { text: "← Start over", next: "welcome" }
        ]
    },

    exp_rb: {
        bot: "red·bridge is a blockchain bridge between Zcash and Avalanche.\n\nMarianna led planning, task tracking and risk follow-up for a 10-person distributed team, handling coordination directly so the CEO only joined the meetings that needed them.",
        options: [
            { text: "← Back to experience", next: "experience" },
            { text: "← Start over", next: "welcome" }
        ]
    },

    contact: {
        bot: "You can reach Marianna through the contact form on this page, or on LinkedIn: linkedin.com/in/majoalfig\n\nOr book a video call directly — it's the fastest way to get started.",
        options: [
            { text: "Book a video call", next: "book" },
            { text: "← Back", next: "welcome" }
        ]
    },

    book: {
        bot: "Great! You can pick a time that works for you directly on Marianna's calendar. 📅",
        options: [
            { text: "Open booking page", next: "open_cal" },
            { text: "← Start over", next: "welcome" }
        ]
    }
};
