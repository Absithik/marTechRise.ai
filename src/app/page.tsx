import type { Metadata } from 'next';
import { OrganizationStructuredData } from '@/components/seo/StructuredData';
import LogoCarousel from '@/components/sections/home/logo-carousel';
import Problems from '@/components/sections/home/problems';
import Services from '@/components/sections/home/services';
import CaseStudies from '@/components/sections/home/case-studies';
import Trust from '@/components/sections/home/trust';
import Tools from '@/components/sections/home/tools';
import Process from '@/components/sections/home/process';
import About from '@/components/sections/home/About';
import LandingCTA from '@/components/sections/home/landing-cta';
import HeroSection from './(home)/hero-section';
import TestimonialSection from './(home)/testimonial-section';

export const metadata: Metadata = {
    title: 'Premium Digital Analytics Consultancy | GA4 & Server-Side Tracking US',
    description:
        'Enterprise-grade digital analytics implementation, GA4 migrations, and server-side tracking. We build clean data pipelines for US & Global growth. Request a technical audit.',
    alternates: { canonical: '/' },
    openGraph: {
        title: 'Technical Digital Analytics Architects | MarTechRise.ai',
        description:
            'Premium GA4 migrations, server-side tracking, and CDP integrations for modern enterprises.',
        url: 'https://martechrise.ai',
        type: 'website',
    },
};

export default function HomePage() {
    return (
        <div className="bg-white min-h-screen text-slate-900 font-sans">
            <OrganizationStructuredData />
            <HeroSection />
            <LogoCarousel />
            <Problems />
            <Services />
            <CaseStudies />
            <Trust />
            <Tools />
            <Process />
            <TestimonialSection />
            <About />
            <LandingCTA />
        </div>
    );
}
