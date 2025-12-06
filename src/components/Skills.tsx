import { portfolioData } from '../data/portfolio';
import { motion } from 'framer-motion';
import { GlowingEffect } from './ui/glowing-effect';
import { Code, Database, Terminal, Layout } from "lucide-react";
import { cn } from '@/lib/utils';

const Skills = () => {
    const { skills } = portfolioData;

    // Map categories to icons
    const getIcon = (category: string) => {
        switch (category) {
            case "Frontend": return <Layout className="h-5 w-5 text-indigo-400" />;
            case "Backend": return <Database className="h-5 w-5 text-purple-400" />;
            case "Tools & DevOps": return <Terminal className="h-5 w-5 text-pink-400" />;
            default: return <Code className="h-5 w-5 text-gray-400" />;
        }
    };

    return (
        <section id="skills" className="py-24 bg-[#0a0a0a] relative">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Technical Skills</h2>
                    <p className="text-gray-400 max-w-2xl text-lg">
                        A curated list of technologies and tools I use to build robust and scalable applications.
                    </p>
                </motion.div>

                {/* Technical Skills Section with Glowing Effect */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-10 text-center">Technical Skills</h3>

                    <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-3 md:grid-rows-1 lg:gap-6">
                        {skills.map((skill) => (
                            <GridItem
                                key={skill.category}
                                area="md:[grid-area:auto]"
                                icon={getIcon(skill.category)}
                                title={skill.category}
                                description={
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {skill.items.map((item) => (
                                            <span key={item} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/10 text-gray-300">
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                }
                            />
                        ))}
                    </ul>
                </motion.div>
            </div>
        </section>
    );
};

interface GridItemProps {
    area: string;
    icon: React.ReactNode;
    title: string;
    description: React.ReactNode;
}

const GridItem = ({ area, icon, title, description }: GridItemProps) => {
    return (
        <li className={cn("min-h-[14rem] list-none", area)}>
            <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
                <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                />
                <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] border-white/10 bg-[#0a0a0a] p-6 shadow-sm md:p-6">
                    <div className="relative flex flex-1 flex-col justify-between gap-3">
                        <div className="w-fit rounded-lg border-[0.75px] border-white/10 bg-white/5 p-2">
                            {icon}
                        </div>
                        <div className="space-y-3">
                            <h3 className="pt-0.5 text-xl leading-[1.375rem] font-semibold font-sans tracking-[-0.04em] md:text-2xl md:leading-[1.875rem] text-balance text-white">
                                {title}
                            </h3>
                            <div className="font-sans text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-gray-400">
                                {description}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </li>
    );
};

export default Skills;
