import { motion } from "framer-motion";

const experiences = [
    {
        role: "Senior Data Engineer",
        company: "JPMorgan Chase",
        duration: "Jul 2025 – Present",

        description:
            "Architecting AI-first data platforms, enterprise data governance solutions, and scalable cloud-native data pipelines supporting Generative AI, fraud detection, and financial analytics.",

        achievements: [
            "Architected AI-first data platforms using PySpark, Ray, Databricks, and AWS, reducing end-to-end data latency by 38% for downstream AI applications.",
            "Engineered semantic data layers with metadata management, data contracts, and Unity Catalog, enabling trusted data discovery and improving LLM retrieval accuracy.",
            "Optimized vector search infrastructure using OpenSearch, Milvus, and Pinecone, improving semantic search relevance by 31%.",
            "Developed secure LangChain, LangGraph, and Claude Code orchestration frameworks with enterprise governance and compliance guardrails.",
            "Implemented MLOps observability using MLflow, Weights & Biases, and OpenTelemetry, reducing production issue resolution time by 42%.",
            "Led AI data engineering initiatives for enterprise feature stores, Text-to-SQL platforms, and metadata lifecycle services supporting fraud detection, credit risk, and financial analytics.",
        ],

        stack: [
            "PySpark",
            "Databricks",
            "AWS",
            "Ray",
            "LangChain",
            "LangGraph",
            "MLflow",
            "OpenTelemetry",
            "OpenSearch",
            "Milvus",
            "Pinecone",
            "Unity Catalog",
        ],
    },

    {
        role: "Data Engineer",
        company: "Mphasis",
        duration: "Feb 2022 – Nov 2023",

        description:
            "Built AI-ready data platforms, feature stores, ETL pipelines, and cloud migration solutions supporting enterprise machine learning and Generative AI workloads.",

        achievements: [
            "Designed PySpark, Apache Spark, AWS Glue, and AWS EMR ETL pipelines for machine learning training and production inference.",
            "Developed Databricks, Snowflake, and Delta Lake feature store pipelines, reducing feature inconsistencies by 35%.",
            "Transformed PDFs, emails, and call logs into vector-ready datasets supporting enterprise Generative AI knowledge retrieval.",
            "Executed AWS and Azure cloud migration initiatives, improving data processing performance by 40%.",
            "Integrated Apache Airflow, Apache Kafka, and Jenkins with MLOps pipelines to automate data refresh and model retraining.",
            "Partnered with data scientists and Agile teams to implement data governance, PII masking, and secure data preparation practices.",
        ],

        stack: [
            "PySpark",
            "Apache Spark",
            "Databricks",
            "Snowflake",
            "Delta Lake",
            "AWS Glue",
            "AWS EMR",
            "Apache Airflow",
            "Apache Kafka",
            "Jenkins",
            "Azure",
        ],
    },

    {
        role: "Data Engineer",
        company: "Freshworks",
        duration: "Jun 2020 – Jan 2022",

        description:
            "Developed cloud-native ETL/ELT pipelines, dimensional data models, and automated workflows supporting SaaS analytics and enterprise reporting.",

        achievements: [
            "Created Python (PySpark), Apache Spark, and SQL ETL/ELT pipelines for cloud-based analytics platforms.",
            "Orchestrated Apache Airflow workflows across AWS, achieving 99% successful pipeline execution.",
            "Modeled dimensional data models for SaaS metrics including ARR, MRR, churn, and monthly active users, improving reporting performance by 30%.",
            "Implemented AWS S3, Amazon Redshift, Snowflake, and Delta Lake data integration workflows.",
            "Built automated data quality validation and schema monitoring routines, improving reporting accuracy by 25%.",
            "Collaborated with data scientists, product teams, and business stakeholders to modernize enterprise data platforms.",
        ],

        stack: [
            "Python",
            "PySpark",
            "SQL",
            "Apache Spark",
            "Apache Airflow",
            "AWS",
            "Amazon Redshift",
            "Snowflake",
            "Delta Lake",
            "Data Modeling",
        ],
    },

    {
        role: "Programmer Analyst – Data Engineer",
        company: "Cognizant",
        duration: "Jan 2020 – May 2020",

        description:
            "Supported enterprise ETL development, SQL reporting, data quality validation, and production support for large-scale data warehouse environments.",

        achievements: [
            "Constructed SQL queries and ETL workflows to extract, transform, and load data into enterprise data warehouses.",
            "Validated and cleansed structured datasets using SQL and Python, improving data accuracy by 20%.",
            "Monitored scheduled ETL batch jobs and restored successful daily processing with 98% pipeline reliability.",
            "Supported Agile Scrum teams by resolving production data integration issues and delivering sprint tasks on schedule.",
            "Documented technical specifications and operational runbooks, reducing onboarding effort by 25%.",
            "Optimized ETL processes and SQL validation routines, reducing manual reconciliation effort by 30%.",
        ],

        stack: [
            "SQL",
            "Python",
            "ETL",
            "Data Warehousing",
            "Data Validation",
            "Agile Scrum",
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
                                        <span className="text-cyan-400 mt-1">
                                            →
                                        </span>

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