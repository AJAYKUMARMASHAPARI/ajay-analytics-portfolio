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
                    Data Analyst • BI Developer • Data Engineer
                </h2>

                <div className="grid lg:grid-cols-2 gap-16 items-start">

                    {/* LEFT SIDE */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="text-neutral-300 text-lg leading-relaxed mb-8">
                            I am a Data Analytics graduate student at Illinois Institute of Technology
                            with 3+ years of experience building analytics systems, ETL pipelines,
                            dashboards, and machine learning solutions using SQL, Python, Power BI,
                            Tableau, Azure, and cloud technologies.
                        </p>

                        <p className="text-neutral-300 text-lg leading-relaxed mb-8">
                            Previously, I worked at Cognizant as a Programmer Analyst and Power BI
                            Developer where I analyzed millions of records, improved reporting
                            accuracy to 97%, automated reporting workflows, and developed scalable
                            dashboards supporting operational and business decision-making.
                        </p>

                        <p className="text-neutral-300 text-lg leading-relaxed">
                            My work focuses on transforming raw data into scalable analytics
                            architectures and actionable business insights through modern data
                            engineering, business intelligence, and machine learning practices.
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
                                    M.S. in Data Analytics & Management
                                </p>

                                <p className="text-neutral-500 text-sm">
                                    Chicago, Illinois • Expected Dec 2025
                                </p>
                            </div>

                            <div>
                                <p className="text-cyan-400 font-semibold text-lg">
                                    Mahatma Gandhi Institute of Technology
                                </p>

                                <p className="text-neutral-300">
                                    B.S. in Computer Science & Engineering
                                </p>

                                <p className="text-neutral-500 text-sm">
                                    Hyderabad, India • 2020
                                </p>
                            </div>
                        </div>

                        {/* CERTIFICATIONS */}
                        <div className="border border-cyan-500/20 rounded-3xl p-8 bg-gradient-to-br from-[#111827] to-black">
                            <h3 className="text-2xl font-semibold text-white mb-6">
                                Certifications
                            </h3>

                            <div className="space-y-4">
                                <p className="text-neutral-300">
                                    • Microsoft Certified: Power BI Data Analyst Associate
                                </p>

                                <p className="text-neutral-300">
                                    • Microsoft Azure Fundamentals
                                </p>

                                <p className="text-neutral-300">
                                    • Accenture Data Analytics & Visualization Simulation
                                </p>
                            </div>
                        </div>

                        {/* LEADERSHIP */}
                        <div className="border border-cyan-500/20 rounded-3xl p-8 bg-gradient-to-br from-[#111827] to-black">
                            <h3 className="text-2xl font-semibold text-white mb-6">
                                Leadership & Activities
                            </h3>

                            <div className="space-y-4">
                                <p className="text-neutral-300">
                                    • Vice President — Student Government Association (SGA)
                                </p>

                                <p className="text-neutral-300">
                                    • Operations Head — TEDxIllinoisTech
                                </p>

                                <p className="text-neutral-300">
                                    • Passionate about analytics engineering, ML systems, and scalable data platforms
                                </p>
                            </div>
                        </div>

                    </motion.div>
                </div>
            </div>
        </section>
    );
}