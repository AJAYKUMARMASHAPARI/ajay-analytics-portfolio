import { motion } from "framer-motion";
import projects from "../data/projects";

export default function Projects() {
    return (
        <section
            id="projects"
            className="px-8 md:px-20 py-28 bg-black"
        >
            <div className="max-w-7xl mx-auto">
                <p className="uppercase tracking-[0.3em] text-sm text-cyan-400 mb-5">
                    Featured Projects
                </p>

                <h2 className="text-5xl font-bold text-white mb-20">
                    Data Engineering & Analytics Projects
                </h2>

                <div className="space-y-16">
                    {projects.map((project) => (
                        <motion.div
                            key={project.title}
                            whileHover={{ scale: 1.01 }}
                            className="grid lg:grid-cols-2 gap-12 items-center border border-cyan-500/20 rounded-[2rem] p-10 bg-gradient-to-br from-[#111827] to-black shadow-2xl"
                        >
                            {/* LEFT SIDE IMAGE */}
                            <div>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="rounded-3xl border border-cyan-500/20 shadow-2xl"
                                />
                            </div>

                            {/* RIGHT SIDE CONTENT */}
                            <div>
                                <p className="uppercase tracking-[0.3em] text-sm text-cyan-400 mb-4">
                                    {project.tech}
                                </p>

                                <h3 className="text-5xl font-bold text-white mb-6 leading-tight">
                                    {project.title}
                                </h3>

                                <p className="text-neutral-300 text-lg leading-relaxed mb-8">
                                    {project.description}
                                </p>

                                {/* FEATURES */}
                                <div className="space-y-3 mb-8">
                                    {project.features?.map((feature, index) => (
                                        <div
                                            key={index}
                                            className="flex items-start gap-3 text-neutral-300"
                                        >
                                            <span className="text-cyan-400 mt-1">→</span>
                                            <p>{feature}</p>
                                        </div>
                                    ))}
                                </div>

                                {/* TECH STACK */}
                                <div className="flex flex-wrap gap-3 mb-10">
                                    {project.stack?.map((item, index) => (
                                        <div
                                            key={index}
                                            className="border border-cyan-500/30 text-cyan-300 px-4 py-2 rounded-full text-sm"
                                        >
                                            {item}
                                        </div>
                                    ))}
                                </div>

                                {/* BUTTONS */}
                                <div className="flex gap-4 flex-wrap">
                                    <a
                                        href={project.live}
                                        target="_blank"
                                        className="bg-cyan-400 text-black px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition"
                                    >
                                        View Dashboard
                                    </a>

                                    <a
                                        href={project.github || "#"}
                                        target="_blank"
                                        className="border border-cyan-500/30 text-white px-6 py-3 rounded-2xl hover:bg-cyan-500/10 transition"
                                    >
                                        GitHub
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}