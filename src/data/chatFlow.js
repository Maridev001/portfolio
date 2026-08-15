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
        bot: "Marianna offers three support packages depending on what your team needs:\n\n• Building the Foundations (~12 weeks)\n• You're Scaling But Ops Are Breaking (~4 months)\n• Operations Maintenance & Optimization (Ongoing)\n\nWant to know more about any of them?",
        options: [
            { text: "Building the Foundations", next: "service1" },
            { text: "You're Scaling But Ops Are Breaking", next: "service2" },
            { text: "Operations Maintenance & Optimization", next: "service3" },
            { text: "← Back", next: "welcome" }
        ]
    },

    service1: {
        bot: "Building the Foundations (~12 weeks) is for teams that need structure fast — Marianna builds the systems and habits that keep work moving.\n\nIncludes: task tracking, communication flow, process documentation, and team alignment & training.",
        options: [
            { text: "Book a call to discuss", next: "book" },
            { text: "← See other services", next: "services" },
            { text: "← Start over", next: "welcome" }
        ]
    },

    service2: {
        bot: "You're Scaling But Ops Are Breaking (~4 months) is for growing teams where old processes no longer hold — Marianna redesigns how work flows and aligns the team around it.\n\nIncludes: workflow design, cross-team coordination, process rollout & adoption, and reporting & insights.",
        options: [
            { text: "Book a call to discuss", next: "book" },
            { text: "← See other services", next: "services" },
            { text: "← Start over", next: "welcome" }
        ]
    },

    service3: {
        bot: "Operations Maintenance & Optimization (Ongoing) is for teams with systems already in place that need ongoing care — Marianna keeps things running, improving, and adapting as you grow.\n\nIncludes: keeping systems running smoothly, monthly improvements & automation, team training & support, and solving problems as they come.",
        options: [
            { text: "Book a call to discuss", next: "book" },
            { text: "← See other services", next: "services" },
            { text: "← Start over", next: "welcome" }
        ]
    },

    process: {
        bot: "The process is simple and structured:\n\n01 → Discovery Call — we talk about where things stand and what's creating friction.\n\n02 → Operational Assessment — mapping your workflows, communication patterns, and task ownership.\n\n03 → Workflow & Team Alignment — building structure and coordinating across priorities.\n\n04 → Ongoing Support — iterating as your team grows.",
        options: [
            { text: "Book a discovery call", next: "book" },
            { text: "← Back", next: "welcome" }
        ]
    },

    experience: {
        bot: "Marianna has 5+ years of experience in startup environments, working across UX, product ownership, and operations.\n\nKey projects:\n• Fund Raisin — PM for a Web3 fundraising platform.\n• red·bridge — Project coordination for a Zcash ↔ Avalanche blockchain bridge.\n\nShe's also CAPM certified by the PMI.",
        options: [
            { text: "Tell me about Fund Raisin", next: "exp_fr" },
            { text: "Tell me about red·bridge", next: "exp_rb" },
            { text: "← Back", next: "welcome" }
        ]
    },

    exp_fr: {
        bot: "Fund Raisin is a fundraising platform where creators launch campaigns and offer digital art as rewards for supporters.\n\nMarianna served as embedded Project Manager — handling roadmap tracking, QA coordination, cross-team communication, and stakeholder reporting.",
        options: [
            { text: "← Back to experience", next: "experience" },
            { text: "← Start over", next: "welcome" }
        ]
    },

    exp_rb: {
        bot: "red·bridge is a blockchain bridge between Zcash and Avalanche.\n\nMarianna coordinated the distributed development team — setting up task management, sprint planning, documentation, and communication flows across the full project lifecycle.",
        options: [
            { text: "← Back to experience", next: "experience" },
            { text: "← Start over", next: "welcome" }
        ]
    },

    contact: {
        bot: "You can reach Marianna here:\n\n📧 mariprofessional@outlook.com\n📱 +34 674-837-224 (WhatsApp)\n💼 LinkedIn: linkedin.com/in/majoalfig\n\nOr book a video call directly — it's the fastest way to get started.",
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
