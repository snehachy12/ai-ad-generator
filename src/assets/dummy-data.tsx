import { UploadIcon, VideoIcon, ZapIcon } from 'lucide-react';

export const featuresData = [
    {
        icon: <UploadIcon className="w-6 h-6" />,
        title: 'Smart Upload',
        desc: 'We analyze your goals, audience, and data to let AI craft ads with a clear, conversion-ready strategy.'
    },
    {
        icon: <ZapIcon className="w-6 h-6" />,
        title: 'Instant Generation',
        desc: 'High-performing AI-generated ads designed for usability, speed, and scale.'
    },
    {
        icon: <VideoIcon className="w-6 h-6" />,
        title: 'Video Synthesis',
        desc: 'We launch AI-powered ads, optimize in real time, and continuously improve for measurable growth.'
    }
];

export const plansData = [
    {
        id: 'starter',
        name: 'Starter',
        price: '$10',
        desc: 'Try the platform at no cost',
        credits: 25,
        features: [
            'Ad goal & audience setup',

            'AI ad copy generation',

            'Ready - to - publish ad creatives',

            '1 feedback revision',

            'Email support',
        ]
    },
    {
        id: 'pro',
        name: 'Growth',
        price: '$29',
        desc: 'Creator & small team..',
        credits: 100,
        features: [
            'Everything in Starter',
            'Advanced AI ad strategy & creative variations',
            'Custom AI-generated ad formats',
            'Continuous performance optimization',
            'Priority support'
        ],
        popular: true
    },
    {
        id: 'ultra',
        name: 'Scale',
        price: '$99',
        desc: 'For brands ready to scale fast.',
        credits: 300,
        features: [
            'Everything in Growth',
            'Dedicated account & AI optimization manager',
            'Continuous campaign improvement',
            'Strategic growth & funnel support',
            'Chat + Email support'
        ]
    }
];

export const faqData = [
    {
        question: 'What services does your platform provide??',
        answer: 'We provide an AI-powered ad generation platform that creates, launches, and optimizes high-performing ads—including copy, creatives, and performance insights—designed to drive measurable growth across digital channels.'
    },
    {
        question: 'Do you work with startups or only large companies?',
        answer: 'We work with startups, growing teams, and established brands. Our AI ad solutions are flexible and scale based on your goals, budget, and growth stage.'
    },
    {
        question: 'How long does it take to generate and launch ads?',
        answer: 'Most ads are generated within minutes. Depending on complexity and platform setup, campaigns can be ready to launch the same day or within a few days.'
    },
    {
        question: 'Do you offer ongoing support after launch?',
        answer: 'Yes. Our AI continuously learns from performance data and optimizes ads over time. We also offer ongoing optimization and growth support plans.'
    }
];

export const footerLinks = [
    {
        title: "Quick Links",
        links: [
            { name: "Home", url: "#" },
            { name: "Features", url: "#" },
            { name: "Pricing", url: "#" },
            { name: "FAQ", url: "#" }
        ]
    },
    {
        title: "Legal",
        links: [
            { name: "Privacy Policy", url: "#" },
            { name: "Terms of Service", url: "#" }
        ]
    },
    {
        title: "Connect",
        links: [
            { name: "Twitter", url: "#" },
            { name: "LinkedIn", url: "#" },
            { name: "GitHub", url: "#" }
        ]
    }
];