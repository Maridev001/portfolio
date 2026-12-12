export const chatFlow = {
    welcome: {
        bot: "Hi! I can tell you about Marianna's work and how she could help your team.\n\nWhat would you like to know?",
        options: [
            { text: "What services do you offer?", next: "services" },
            { text: "How does the process work?", next: "process" },
            { text: "What's your experience?", next: "experience" },
            { text: "How do I get in touch?", next: "contact" }
        ]
    },

    services: {
        bot: "Marianna works in three ways, depending on what your team needs:\n\n• Ops Sprint (1 month)\n• Building the Foundations (3 months)\n• Fractional Project Manager (ongoing, monthly)\n\nWhich one would you like to know more about?",
        options: [
            { text: "Ops Sprint", next: "service1" },
            { text: "Building the Foundations", next: "service2" },
            { text: "Fractional Project Manager", next: "service3" },
            { text: "← Back", next: "welcome" }
        ]
    },

    service1: {
        bot: "Ops Sprint (1 month): four weeks to see where things stand and get moving. Marianna looks at how work really flows, sets up the basics and leaves you a clear plan.\n\nIncludes: workflow & bottleneck diagnosis, task board & priorities, and a roadmap with next steps.",
        options: [
            { text: "Book a call", next: "book" },
            { text: "← See other services", next: "services" },
            { text: "← Start over", next: "welcome" }
        ]
    },

    service2: {
        bot: "Building the Foundations (3 months): three months to put order in place and make it stick. Marianna designs the workflows, documentation and meeting rhythm with your team, and stays until it's simply how you work.\n\nIncludes: workflow design & documentation, communication & meeting rhythms, and team training & handover.",
        options: [
            { text: "Book a call", next: "book" },
            { text: "← See other services", next: "services" },
            { text: "← Start over", next: "welcome" }
        ]
    },

    service3: {
        bot: "Fractional Project Manager (ongoing): a few fixed days a month with Marianna as your project manager, without a full-time hire. She keeps projects on track, watches the risks and keeps leadership up to date.\n\nIncludes: project delivery & follow-up, risk & blocker management, and status reporting for leadership.",
        options: [
            { text: "Book a call", next: "book" },
            { text: "← See other services", next: "services" },
            { text: "← Start over", next: "welcome" }
        ]
    },

    process: {
        bot: "You can start at whichever step fits you:\n\n01 → Discovery call: we talk about how things are going and what's getting in the way.\n\n02 → Diagnose (Ops Sprint, 1 month): mapping workflows, ownership and risks, and setting up the basics.\n\n03 → Build (Building the Foundations, 3 months): workflows, documentation and team rhythm, until they stick.\n\n04 → Lead (Fractional PM, ongoing): Marianna stays on as your project manager while you focus on the vision.",
        options: [
            { text: "Book a call", next: "book" },
            { text: "← Back", next: "welcome" }
        ]
    },

    experience: {
        bot: "Marianna has 6 years in tech, the last 3 as a project manager. She started in UX and product.\n\nMain projects:\n• Fund Raisin: PM for a Web3 fundraising platform.\n• red·bridge: PM for a blockchain bridge between Zcash and Avalanche.\n\nShe's CAPM certified and a member and volunteer of the PMI Barcelona Chapter.",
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
        bot: "You can write to Marianna through the contact form on this page, or find her on LinkedIn: linkedin.com/in/majoalfig\n\nIf you'd rather talk, book a call.",
        options: [
            { text: "Book a call", next: "book" },
            { text: "← Back", next: "welcome" }
        ]
    },

    book: {
        bot: "You can pick a time that suits you on Marianna's calendar.",
        options: [
            { text: "Open booking page", next: "open_cal" },
            { text: "← Start over", next: "welcome" }
        ]
    }
};
