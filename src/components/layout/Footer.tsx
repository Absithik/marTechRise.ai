import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Globe, Phone, MapPin } from 'lucide-react';

const Linkedin = ({ size = 24, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) => (
    <svg
        xmlns="http://www.w3.org/2005/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);

const Twitter = ({ size = 24, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) => (
    <svg
        xmlns="http://www.w3.org/2005/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
);

const Github = ({ size = 24, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) => (
    <svg
        xmlns="http://www.w3.org/2005/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
);

const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-900 text-white py-24">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="max-w-xs">
                        <Link href="/" className="flex items-center gap-2 mb-6 group">
                            <Image
                                src="/assets/martechrise_logo.png"
                                alt="MartechRise Logo"
                                width={240}
                                height={80}
                                priority
                                className="h-18 w-40 object-contain"
                            />
                        </Link>
                        <p className="text-slate-400 leading-relaxed mb-6">
                            Technical analytics architects for the modern enterprise. We build clean data pipelines that drive growth.
                        </p>

                        <div className="flex flex-col gap-4 mb-8">
                            <a href="tel:+916382915027" className="flex items-center gap-3 text-slate-400 hover:text-indigo-400 transition-colors group">
                                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-indigo-600/20 transition-all">
                                    <Phone size={18} className="text-indigo-400" />
                                </div>
                                <span className="text-sm font-medium tracking-wide">+91-6382915027</span>
                            </a>
                            <div className="flex items-center gap-3 text-slate-400">
                                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                                    <MapPin size={18} className="text-indigo-400" />
                                </div>
                                <span className="text-sm font-medium tracking-wide">Chennai, India</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 cursor-default hover:bg-indigo-600/20 hover:text-indigo-400 transition-all">
                                <Linkedin size={18} />
                            </span>
                            <span className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 cursor-default">
                                <Twitter size={18} />
                            </span>
                            <span className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 cursor-default">
                                <Github size={18} />
                            </span>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Solutions</h4>
                        <div className="flex flex-col gap-4 text-slate-400">
                            <Link href="/services" className="hover:text-white transition-colors">Tracking Architecture & Solution Design</Link>
                            <Link href="/services" className="hover:text-white transition-colors">Implementation Across Platforms</Link>
                            <Link href="/services" className="hover:text-white transition-colors">Data Collection & Event Standardization</Link>
                            <Link href="/services" className="hover:text-white transition-colors">Server-Side & First-Party Data Setup</Link>
                            <Link href="/services" className="hover:text-white transition-colors">QA, Validation & Data Accuracy</Link>
                            <Link href="/services" className="hover:text-white transition-colors">Insights, Reporting & Optimization</Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Company</h4>
                        <div className="flex flex-col gap-4 text-slate-400">
                            <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
                            <Link href="/industries" className="hover:text-white transition-colors">Industries</Link>
                            <Link href="/blog" className="hover:text-white transition-colors">Insights</Link>
                            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Legal</h4>
                        <div className="flex flex-col gap-4 text-slate-400">
                            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                            <Link href="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500">
                    <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
                        <div>© {new Date().getFullYear()} Martech Rise. All rights reserved.</div>
                        <div className="hidden md:block w-px h-4 bg-white/10" />
                        <div className="flex items-center gap-1.5">
                            <span className="opacity-70">Powered by</span>
                            <Link href="https://nkmoderntechnology.com/" target="_blank" className="hover:text-indigo-400 transition-colors font-semibold">
                                NK Modern Technology
                            </Link>
                        </div>
                    </div>
                    <div className="flex items-center gap-8">
                        <div>99.8% Data Accuracy Guaranteed</div>
                        <div>GDPR/CCPA Compliant Infrastructure</div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
