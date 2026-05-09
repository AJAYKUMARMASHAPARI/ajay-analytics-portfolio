import { motion } from "framer-motion";

const experiences = [
    {
        role: "Programmer Analyst | Power BI Developer",
        company: "Cognizant Technology Solutions",
        duration: "Oct 2020 – Jun 2023",

        description:
            "Worked on large-scale analytics, SQL reporting, dashboard automation, and data validation workflows supporting operational decision-making.",

        achievements: [
            "Analyzed 10M+ records using SQL joins, aggregations, and window functions.",
            "Built Power BI dashboards and Excel reports improving KPI visibility.",
            "Improved reporting accuracy to 97% using validation and reconciliation checks.",
            "Collaborated with business stakeholders to translate reporting requirements into analytics solutions.",
        ],

        stack: [
            "SQL",
            "Power BI",
            "Excel",
            "Python",
            "Data Validation",
            "Reporting",
        ],
    },

    {
        role: "Student Success Data Analyst",
        company: "Chicago Difference",
        duration: "Oct 2024 – Dec 2025",

        description:
            "Analyzed student engagement and academic performance data to improve retention and support decision-making.",

        achievements: [
            "Managed and tracked academic progress for 20+ students.",
            "Used Excel pivot tables and lookup functions to identify at-risk students.",
            "Escalated data-driven insights to advising and leadership teams.",
        ],

        stack: [
            "Excel",
            "Data Analysis",
            "Student Analytics",
            "Reporting",
        ],
    },

    {
        role: "Programmer Analyst Trainee",
        company: "Cognizant Technology Solutions",
        duration: "Jan 2020 – May 2020",

        description:
            "Supported reporting, data cleaning, and analytics workflows using Python and SQL.",

        achievements: [
            "Cleaned and analyzed datasets using Python and SQL.",
            "Resolved duplicate and inconsistent data records.",
            "Prepared structured datasets for reporting and business analysis.",
        ],

        stack: [
            "Python",
            "SQL",
            "Data Cleaning",
            "Analytics",
        ],
    },
];

export default function Experience() {
    return (
        <section
            id="experience"
            className="px-8 md:px-20 py-28 bg-black border-t border-neutral-900"
        >
            <div className="max-w-7xl mx-auto">
                <p className="uppercase tracking-[0.3em] text-sm text-cyan-400 mb-5">
                    Experience
                </p>

                <h2 className="text-5xl font-bold text-white mb-20">
                    Professional Experience
                </h2>

                <div className="space-y-12">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ scale: 1.01 }}
                            className="border border-cyan-500/20 rounded-[2rem] p-10 bg-gradient-to-br from-[#111827] to-black"
                        >
                            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                                <div>
                                    <h3 className="text-3xl font-bold text-white mb-2">
                                        {exp.role}
                                    </h3>

                                    <p className="text-cyan-400 text-lg">
                                        {exp.company}
                                    </p>
                                </div>

                                <p className="text-neutral-400 mt-4 lg:mt-0">
                                    {exp.duration}
                                </p>
                            </div>

                            <p className="text-neutral-300 text-lg leading-relaxed mb-8">
                                {exp.description}
                            </p>

                            <div className="space-y-3 mb-8">
                                {exp.achievements.map((achievement, i) => (
                                    <div
                                        key={i}
                                        className="flex items-start gap-3 text-neutral-300"
                                    >
                                        <span className="text-cyan-400 mt-1">→</span>

                                        <p>{achievement}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {exp.stack.map((item, i) => (
                                    <div
                                        key={i}
                                        className="border border-cyan-500/30 text-cyan-300 px-4 py-2 rounded-full text-sm"
                                    >
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}