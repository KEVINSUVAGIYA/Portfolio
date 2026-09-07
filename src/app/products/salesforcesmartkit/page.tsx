import type { Metadata } from "next";
import { SalesforceSmartKitPage } from "./SalesforceSmartKitPage";
import { BASE_PATH, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
    title: "Salesforce SmartKit — Salesforce Inspector Alternative | Data Export & Import Extension",
    description: "Salesforce SmartKit is the ultimate Salesforce Inspector alternative Chrome extension. Features SOQL query IDE, fast data export, client-side bulk data import, record inspector, metadata browser, and org limits.",
    keywords: [
        "salesforce inspector",
        "salesforce inspector alternative",
        "salesforce smartkit",
        "smartkit",
        "data export",
        "data import",
        "salesforce data export",
        "salesforce data import",
        "SOQL query editor",
        "record inspector",
        "salesforce chrome extension",
        "salesforce admin toolkit",
        "salesforce developer tools"
    ],
    alternates: {
        canonical: "/products/salesforcesmartkit",
    },
    openGraph: {
        title: "Salesforce SmartKit — Salesforce Inspector Alternative | Data Export & Import",
        description: "The ultimate Salesforce Inspector alternative Chrome extension. Features SOQL query IDE, fast data export, client-side bulk data import, record inspector, and metadata browser.",
        url: "/products/salesforcesmartkit",
        type: "website",
        images: [
            {
                url: `${BASE_PATH}/products/salesforcesmartkit-logo.png`,
                alt: "Salesforce SmartKit Logo",
            },
        ],
    },
    twitter: {
        card: "summary",
        title: "Salesforce SmartKit — Salesforce Inspector Alternative | Data Export & Import",
        description: "The ultimate Salesforce Inspector alternative Chrome extension. Features SOQL query IDE, fast data export, client-side bulk data import, and record inspector.",
        images: [`${BASE_PATH}/products/salesforcesmartkit-logo.png`],
    },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Salesforce SmartKit",
    alternateName: ["SmartKit", "Salesforce Inspector Alternative", "SmartKit Chrome Extension"],
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Chrome",
    url: `${SITE_URL}/products/salesforcesmartkit`,
    image: `${SITE_URL}${BASE_PATH}/products/salesforcesmartkit-logo.png`,
    description: "The ultimate Salesforce Inspector alternative Chrome extension. Features SOQL IDE, fast data export, bulk CSV data import, record inspector, metadata browser, permissions analyzer, and org limits.",
    offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD"
    },
    keywords: "salesforce inspector, salesforce smartkit, smartkit, data export, data import, SOQL IDE, record inspector"
};

export default function page() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <SalesforceSmartKitPage />
        </>
    );
}


