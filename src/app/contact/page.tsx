import { Metadata } from 'next';
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
    title: "Contact MarTechRise | Enterprise Digital Analytics Consulting US & Global",
    description: "Ready to fix your tracking architecture? Contact our certified GA4, Adobe Analytics, and CDP implementation experts for a custom enterprise audit.",
    alternates: {
        canonical: '/contact'
    },
    openGraph: {
        title: "Contact MarTechRise | Enterprise Digital Analytics Consulting US & Global",
        description: "Ready to fix your tracking architecture? Contact our certified GA4, Adobe Analytics, and CDP implementation experts for a custom enterprise audit.",
        url: "https://martechrise.ai/contact",
        siteName: "MarTechRise.ai",
        images: [
            {
                url: "https://martechrise.ai/assets/martechrise_logo.png",
                width: 800,
                height: 600,
                alt: "MarTechRise Logo",
            },
        ],
        locale: "en_US",
        type: "website",
    },
};

export default function ContactPage() {
    return <ContactPageClient />;
}
