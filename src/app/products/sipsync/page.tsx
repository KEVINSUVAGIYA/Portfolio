import type { Metadata } from "next";
import { SipSyncContent } from "./SipSyncPage";
import { BASE_PATH, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
    title: "SipSync — Water Reminder & Hydration Tracker Chrome Extension",
    description: "SipSync is a beautiful Chrome extension that keeps you healthy with smart water reminders, hydration tracking, customizable sound effects, and monthly statistics.",
    keywords: [
        "SipSync",
        "Water Reminder",
        "Hydration Tracker",
        "Water Intake Tracker",
        "Water Reminder Chrome Extension",
        "Hydration Calendar",
        "Daily Water Goal",
        "Customizable Sound Effects",
        "Health Extension",
        "Productivity Tool",
        "Chrome Extension"
    ],
    alternates: {
        canonical: "/products/sipsync",
    },
    openGraph: {
        title: "SipSync — Water Reminder & Hydration Tracker Chrome Extension",
        description: "Stay hydrated with SipSync, a beautiful Chrome Extension that reminds you to drink water with smart notifications and customizable sound effects.",
        url: "/products/sipsync",
        type: "website",
        images: [
            {
                url: `${BASE_PATH}/products/sipsync-logo.png`,
                alt: "SipSync Logo",
            },
        ],
    },
    twitter: {
        card: "summary",
        title: "SipSync — Water Reminder & Hydration Tracker Chrome Extension",
        description: "Stay hydrated with SipSync, a beautiful Chrome Extension that reminds you to drink water with smart notifications.",
        images: [`${BASE_PATH}/products/sipsync-logo.png`],
    },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "SipSync",
    alternateName: ["SipSync Water Reminder", "SipSync Hydration Tracker"],
    applicationCategory: "HealthApplication",
    operatingSystem: "Chrome",
    url: `${SITE_URL}/products/sipsync`,
    image: `${SITE_URL}${BASE_PATH}/products/sipsync-logo.png`,
    description: "SipSync is a beautiful, 100% local Chrome extension for water reminders, hydration tracking, customizable sound effects, and monthly statistics.",
    offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD"
    },
    keywords: "SipSync, Water Reminder, Hydration Tracker, Chrome Extension, Water Intake"
};

export default function page() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <SipSyncContent />
        </>
    );
}

