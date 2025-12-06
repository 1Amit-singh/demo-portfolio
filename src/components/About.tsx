import { portfolioData } from '../data/portfolio';
import { motion } from 'framer-motion';

const About = () => {
    const { personalInfo } = portfolioData;

    return (
        <section id="about" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center mb-20"
                >
                    {/* Image Side */}
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500" />
                        <div className="relative aspect-square rounded-2xl overflow-hidden bg-white/5 border border-white/10">
                            <img
                                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                                alt={personalInfo.name}
                                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                            />
                        </div>
                    </div>

                    {/* Content Side */}
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                            About Me
                        </h2>
                        <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
                            <p>
                                Hello! I'm <span className="text-white font-medium">{personalInfo.name}</span>, a {personalInfo.title} based in {personalInfo.location}.
                            </p>
                            <p>
                                {personalInfo.bio}
                            </p>
                            <p>
                                My journey in web development started 2 years ago, and since then, I've had the privilege of working at a <span className="text-indigo-400">tech startup</span> and a <span className="text-indigo-400">creative agency</span>.
                            </p>
                            <p>
                                I focus on building accessible, inclusive products and digital experiences for a variety of clients. When I'm not coding, you can find me exploring new technologies, contributing to open source, or hiking.
                            </p>
                        </div>

                        <div className="mt-8 flex gap-4">
                            {Object.entries(personalInfo.socials).map(([platform, url]) => (
                                <a
                                    key={platform}
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-indigo-400 transition-colors capitalize font-medium"
                                >
                                    {platform}
                                </a>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
