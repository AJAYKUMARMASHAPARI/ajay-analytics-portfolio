import { motion } from "framer-motion";
import profileImage from "../assets/images/Ajay.jpeg";

export default function Hero() {
    return (
        <section className="min-h-screen bg-black flex items-center px-8 md:px-20 pt-20">
            <div className="max-w-7xl mx-auto w-full">

                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* LEFT SIDE */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm mb-6">
                            AI • Data Engineering • Cloud
                        </p>

                        <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight mb-6">
                            Ajay K. Mashapari
                        </h1>

                        <h2 className="text-2xl text-cyan-400 font-semibold mb-8">
                            Senior Data Engineer • AI Data Platforms
                        </h2>

                        <p className="text-neutral-300 text-xl leading-relaxed max-w-2xl mb-10">
                            I build cloud-native data platforms, scalable ETL/ELT pipelines,
                            AI-ready data architectures, and enterprise Generative AI
                            solutions using Databricks, PySpark, Apache Spark, AWS,
                            Snowflake, and modern data engineering technologies.
                        </p>

                        {/* BUTTONS */}
                        <div className="flex gap-5 flex-wrap">

                            <a
                                href="#projects"
                                className="bg-cyan-400 text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition"
                            >
                                View Projects
                            </a>

                            <a
                                href="#contact"
                                className="border border-cyan-500/30 text-white px-8 py-4 rounded-2xl hover:bg-cyan-500/10 transition"
                            >
                                Contact Me
                            </a>

                            <a
                                href="https://drive.google.com/file/d/1XuAT86Zt01VJ3hTBcV_DTn5D05aAWYbh/view?usp=sharing"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border border-cyan-400 text-cyan-400 px-8 py-4 rounded-2xl hover:bg-cyan-400 hover:text-black transition"
                            >
                                View Resume
                            </a>

                        </div>
                    </motion.div>

                    {/* RIGHT SIDE IMAGE */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="flex justify-center"
                    >
                        <div className="relative">

                            {/* GLOW EFFECT */}
                            <div className="absolute inset-0 bg-cyan-400 blur-[120px] opacity-20 rounded-full"></div>

                            <img
                                src={profileImage}
                                alt="Ajay Mashapari"
                                className="relative w-[420px] h-[420px] object-cover rounded-[3rem] border border-cyan-500/30 shadow-2xl"
                            />

                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}