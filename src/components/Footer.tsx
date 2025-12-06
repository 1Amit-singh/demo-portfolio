import { portfolioData } from '../data/portfolio';
import { Github, Linkedin, Twitter, Heart } from 'lucide-react';

const Footer = () => {
    const { personalInfo } = portfolioData;

    return (
        <footer className="bg-black border-t border-white/10 py-12">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left">
                        <span className="text-xl font-bold text-white tracking-tight block mb-2">Amit.Dev</span>
                        <p className="text-gray-500 text-sm">
                            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
                        </p>
                    </div>

                    <div className="flex items-center gap-6">
                        <a href={personalInfo.socials.github} className="text-gray-400 hover:text-white transition-colors">
                            <Github className="w-5 h-5" />
                        </a>
                        <a href={personalInfo.socials.linkedin} className="text-gray-400 hover:text-white transition-colors">
                            <Linkedin className="w-5 h-5" />
                        </a>
                        <a href={personalInfo.socials.twitter} className="text-gray-400 hover:text-white transition-colors">
                            <Twitter className="w-5 h-5" />
                        </a>
                    </div>
                </div>

                <div className="mt-8 text-center text-gray-600 text-sm flex items-center justify-center gap-1">
                    Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> using React & Tailwind CSS
                </div>
            </div>
        </footer>
    );
};

export default Footer;
