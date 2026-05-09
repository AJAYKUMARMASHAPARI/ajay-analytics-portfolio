import ctaImage from "../assets/images/08_cta_safety_dashboard.png";
import linkedinImage from "../assets/images/01_linkedin_datamart.png";
import cropImage from "../assets/images/02_smart_crop_prediction.png";
import healthcareImage from "../assets/images/07_healthcare_validation.png";
import snowflakeImage from "../assets/images/12_house_loan_analytics.png";
import transitImage from "../assets/images/10_transit_delay_prediction.png";

const projects = [
    {
        title: "LinkedIn DataMart",

        tech:
            "Azure • Pentaho • Dremio • Power BI • SQL",

        description:
            "Built an enterprise-style ETL and analytics pipeline integrating LinkedIn profile and recruitment data into a scalable DataMart architecture.",

        features: [
            "Built ETL workflows using Pentaho and Proxycurl APIs.",
            "Designed bronze, silver, and gold data layers.",
            "Implemented star schema data modeling.",
            "Developed interactive Power BI dashboards.",
        ],

        stack: [
            "Python",
            "SQL",
            "Azure",
            "Power BI",
            "Pentaho",
            "Dremio",
            "Docker",
        ],

        image: linkedinImage,

        live:
            "https://public.tableau.com/app/profile/ajay.kumar.mashapari2916/viz/visual_A20527457/Dashboard1",

        github:
            "https://github.com/AJAYKUMARMASHAPARI/LinkedIn-DataMart",
    },

    {
        title: "CTA Transit Safety & Ridership Analytics",

        tech:
            "Python • MySQL • Tableau • APIs • Geospatial Analytics",

        description:
            "Built an end-to-end analytics pipeline integrating CTA ridership, crime, and city safety datasets.",

        features: [
            "Processed 8.5M+ crime records and transit datasets.",
            "Implemented geospatial mapping workflows.",
            "Built MySQL star schema warehouse models.",
            "Created Tableau dashboards for safety analysis.",
        ],

        stack: [
            "Python",
            "MySQL",
            "Tableau",
            "ETL",
            "Pandas",
            "APIs",
        ],

        image: transitImage,

        live:
            "https://public.tableau.com/app/profile/ajay.kumar.mashapari2916/viz/ctatrends/Dashboard1",

        github:
            "https://github.com/AJAYKUMARMASHAPARI/my_portfolio",
    },

    {
        title: "House Loan Analytics",

        tech:
            "Snowflake • Azure Blob Storage • Tableau",

        description:
            "Built a scalable cloud-based loan analytics platform using Snowflake and Azure for credit risk analysis.",

        features: [
            "Designed Snowflake external staging pipelines.",
            "Implemented fact and dimension tables.",
            "Automated refresh pipelines using MERGE logic.",
            "Built Tableau dashboards for risk analysis.",
        ],

        stack: [
            "Snowflake",
            "Azure",
            "SQL",
            "Tableau",
            "Cloud ETL",
            "Data Modeling",
        ],

        image: snowflakeImage,

        live: "#",

        github: "#",
    },

    {
        title: "Smart Crop Prediction",

        tech:
            "Python • Scikit-learn • XGBoost • Machine Learning",

        description:
            "Developed machine learning models to predict crop yields using environmental and soil datasets.",

        features: [
            "Evaluated 15+ ML models.",
            "Achieved 81.35% accuracy and 0.913 R².",
            "Applied SMOTE balancing and feature engineering.",
            "Identified top agricultural yield drivers.",
        ],

        stack: [
            "Python",
            "Scikit-learn",
            "XGBoost",
            "EDA",
            "Feature Engineering",
        ],

        image: cropImage,

        live:
            "https://github.com/AJAYKUMARMASHAPARI/Smart-Crop-Prediction",

        github:
            "https://github.com/AJAYKUMARMASHAPARI/Smart-Crop-Prediction",
    },

    {
        title: "Healthcare Data Validation System",

        tech:
            "Python • SQL • Tableau • Data Quality",

        description:
            "Built an automated healthcare reimbursement audit and validation system improving reporting accuracy and compliance.",

        features: [
            "Processed 25K+ reimbursement records.",
            "Reduced manual audit checks by 40%.",
            "Embedded SQL-based validation rules.",
            "Improved audit turnaround time by 60%.",
        ],

        stack: [
            "Python",
            "SQL",
            "Tableau",
            "Data Validation",
            "Analytics",
        ],

        image: healthcareImage,

        live: "#",

        github: "#",
    },

    {
        title: "Predictive Modeling for Transit Delays",

        tech:
            "Python • Pandas • Scikit-learn",

        description:
            "Developed machine learning models predicting transit delays using traffic, weather, and time-series features.",

        features: [
            "Processed and engineered 25,000+ records.",
            "Built predictive ML classification models.",
            "Improved prediction accuracy using feature engineering.",
            "Identified key delay-driving conditions.",
        ],

        stack: [
            "Python",
            "Machine Learning",
            "Scikit-learn",
            "Pandas",
            "Feature Engineering",
        ],

        image: ctaImage,

        live: "#",

        github: "#",
    },
];

export default projects;