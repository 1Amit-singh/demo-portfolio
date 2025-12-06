import { portfolioData } from '../data/portfolio';
import { motion } from 'framer-motion';

const Experience = () => {
    const { experience } = portfolioData;

    return (
        <section id="experience" className="py-24 bg-[#0a0a0a]">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Work Experience</h2>
                    <p className="text-gray-400 max-w-2xl text-lg">
                        My professional journey and the companies I've had the pleasure to work with.
                    </p>
                </motion.div>

                <div className="relative border-l border-white/10 ml-3 md:ml-6 space-y-12">
                    {experience.map((job, idx) => (
                        <motion.div
                            key={job.id}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative pl-8 md:pl-12"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-indigo-500 ring-4 ring-[#0a0a0a]" />

                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-white">{job.role}</h3>
                                    <p className="text-indigo-400 font-medium">{job.company}</p>
                                </div>
                                <span className="text-sm text-gray-500 mt-1 sm:mt-0 font-mono bg-white/5 px-3 py-1 rounded-full w-fit">
                                    {job.period}
                                </span>
                            </div>

                            <p className="text-gray-400 mb-4 leading-relaxed">
                                {job.description}
                            </p>

                            <ul className="space-y-2">
                                {job.achievements.map((achievement, i) => (
                                    <li key={i} className="flex items-start gap-3 text-gray-400 text-sm">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500/50 flex-shrink-0" />
                                        {achievement}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
