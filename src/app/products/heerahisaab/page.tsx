import type { Metadata } from "next";
import { HeeraHisaabContent } from "./HeeraHisaabPage";
import { BASE_PATH, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
    title: "HeeraHisaab — Intelligent Diamond Work & Earnings Tracker PWA",
    description: "HeeraHisaab is a premium progressive web app (PWA) for diamond workers to log daily work, track diamond earnings, and monitor monthly progress in English & Gujarati.",
    keywords: [
        "HeeraHisaab",
        "Diamond Tracking",
        "Diamond Worker App",
        "Diamond Crafting Tracker",
        "Diamond Earnings Calculator",
        "Diamond Industry App",
        "Heera Hisaab PWA",
        "Diamond Work Log",
        "Gujarati Diamond App",
        "Surat Diamond App",
        "Progressive Web App"
    ],
    alternates: {
        canonical: "/products/heerahisaab",
    },
    openGraph: {
        title: "HeeraHisaab — Intelligent Diamond Work & Earnings Tracker PWA",
        description: "A premium PWA for diamond workers to log daily work, track diamond earnings, and monitor monthly progress — in English & Gujarati.",
        url: "/products/heerahisaab",
        type: "website",
        images: [
            {
                url: `${BASE_PATH}/products/heerahisaab-logo.png`,
                alt: "HeeraHisaab Logo",
            },
        ],
    },
    twitter: {
        card: "summary",
        title: "HeeraHisaab — Intelligent Diamond Work & Earnings Tracker PWA",
        description: "A premium PWA for diamond workers to log daily work, track earnings, and monitor monthly progress.",
        images: [`${BASE_PATH}/products/heerahisaab-logo.png`],
    },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "HeeraHisaab",
    alternateName: ["Heera Hisaab", "HeeraHisaab Diamond Tracker"],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web / iOS / Android / PWA",
    url: `${SITE_URL}/products/heerahisaab`,
    image: `${SITE_URL}${BASE_PATH}/products/heerahisaab-logo.png`,
    description: "HeeraHisaab is an intelligent progressive web app for diamond workers to track daily work logs, calculate monthly earnings, and analyze crafting progress in English & Gujarati.",
    offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD"
    },
    keywords: "HeeraHisaab, Diamond Tracking, Diamond Worker App, Diamond Earnings, Surat Diamond App"
};

export default function page() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <HeeraHisaabContent />
        </>
    );
}

