import { motion } from "framer-motion";

export default function About() {
    return (
        <section
            id="about"
            className="px-8 md:px-20 py-28 bg-black border-t border-neutral-900"
        >
            <div className="max-w-7xl mx-auto">

                <p className="uppercase tracking-[0.3em] text-sm text-cyan-400 mb-5">
                    About Me
                </p>

                <h2 className="text-5xl font-bold text-white mb-16">
                    Senior Data Engineer • AI Data Platforms • Cloud Architecture
                </h2>

                <div className="grid lg:grid-cols-2 gap-16 items-start">

                    {/* LEFT SIDE */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="text-neutral-300 text-lg leading-relaxed mb-8">
                            I am a Senior Data Engineer with 5+ years of experience designing
                            cloud-native data platforms, scalable ETL/ELT pipelines, and
                            AI-ready data architectures using Python, SQL, PySpark,
                            Databricks, Apache Spark, AWS, and modern data engineering
                            technologies.
                        </p>

                        <p className="text-neutral-300 text-lg leading-relaxed mb-8">
                            Currently at JPMorgan Chase, I build enterprise-scale data
                            platforms powering Generative AI, Retrieval-Augmented Generation
                            (RAG), fraud detection, credit risk analytics, and intelligent AI
                            agents. My work focuses on data governance, semantic search,
                            vector databases, metadata management, and enterprise MLOps.
                        </p>

                        <p className="text-neutral-300 text-lg leading-relaxed">
                            I enjoy solving complex data engineering challenges by building
                            reliable, scalable, and AI-first data ecosystems that enable
                            faster business decisions, trusted analytics, and production-ready
                            machine learning solutions.
                        </p>
                    </motion.div>

                    {/* RIGHT SIDE */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-6"
                    >

                        {/* EDUCATION */}
                        <div className="border border-cyan-500/20 rounded-3xl p-8 bg-gradient-to-br from-[#111827] to-black">
                            <h3 className="text-2xl font-semibold text-white mb-6">
                                Education
                            </h3>

                            <div className="mb-6">
                                <p className="text-cyan-400 font-semibold text-lg">
                                    Illinois Institute of Technology
                                </p>

                                <p className="text-neutral-300">
                                    Master of Science in Information Technology and Management
                                </p>

                                <p className="text-neutral-500 text-sm">
                                    Chicago, Illinois • Dec 2025
                                </p>
                            </div>

                            <div>
                                <p className="text-cyan-400 font-semibold text-lg">
                                    Mahatma Gandhi Institute of Technology
                                </p>

                                <p className="text-neutral-300">
                                    Bachelor of Technology in Computer Science and Engineering
                                </p>

                                <p className="text-neutral-500 text-sm">
                                    Hyderabad, India • Oct 2020
                                </p>
                            </div>
                        </div>

                        {/* EXPERTISE */}
                        <div className="border border-cyan-500/20 rounded-3xl p-8 bg-gradient-to-br from-[#111827] to-black">
                            <h3 className="text-2xl font-semibold text-white mb-6">
                                Core Expertise
                            </h3>

                            <div className="space-y-4">
                                <p className="text-neutral-300">
                                    • AI Data Platforms & Generative AI
                                </p>

                                <p className="text-neutral-300">
                                    • Databricks, Apache Spark, PySpark & Delta Lake
                                </p>

                                <p className="text-neutral-300">
                                    • AWS, Snowflake, BigQuery & Cloud Data Engineering
                                </p>

                                <p className="text-neutral-300">
                                    • RAG, LangChain, LangGraph & Vector Search
                                </p>

                                <p className="text-neutral-300">
                                    • Data Governance, MLOps & Enterprise Analytics
                                </p>
                            </div>
                        </div>

                        {/* INTERESTS */}
                        <div className="border border-cyan-500/20 rounded-3xl p-8 bg-gradient-to-br from-[#111827] to-black">
                            <h3 className="text-2xl font-semibold text-white mb-6">
                                Professional Interests
                            </h3>

                            <div className="space-y-4">
                                <p className="text-neutral-300">
                                    • Enterprise AI & Agentic Workflows
                                </p>

                                <p className="text-neutral-300">
                                    • Real-Time Data Streaming & Lakehouse Architecture
                                </p>

                                <p className="text-neutral-300">
                                    • Cloud-Native Data Engineering & Platform Design
                                </p>

                                <p className="text-neutral-300">
                                    • Building Scalable, Secure & Intelligent Data Systems
                                </p>
                            </div>
                        </div>

                    </motion.div>
                </div>
            </div>
        </section>
    );
}