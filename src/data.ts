export const profile = {
  name: 'Mayank Gupta',
  role: "AI Automation · Machine Learning · Quantitative Research",
  education: 'M.Sc. Data Science · NMIMS',
  location: 'Mumbai, India',
  github: 'https://github.com/Mynk724',
  linkedin: "https://www.linkedin.com/in/mayank-gupta-b3b712253",
  email: "mayankgpt952@gmail.com",
  resume: '',
};
export const projects = [
  {
    "title": "SupportFlow AI",
    "category": "Generative AI",
    "description": "Designed a multi-agent customer support system for e-commerce businesses that retrieves company policies, investigates order issues, evaluates proposed resolutions and escalates unresolved cases.",
    "stack": [
      "Python",
      "LangGraph",
      "LangChain",
      "RAG",
      "ChromaDB",
      "FastAPI",
      "React"
    ],
    "evidence": [
      {
        "value": "6",
        "label": "Specialized agents"
      },
      {
        "value": "RAG",
        "label": "Knowledge retrieval"
      },
      {
        "value": "HITL",
        "label": "Human escalation"
      },
      { "value": "41/41", "label": "Backend regression assertions (development tests)" },
      { "value": "5/5", "label": "Browser chat scenarios (development tests)" }
    ],
    "application": "Applicable to customer support automation, internal knowledge assistants and policy-based business workflows.",
    "status": "Development tested · Cloud deployment not verified",
    "link": "https://github.com/Mynk724/SupportFlow-AI"
  },
  {
    "title": "QuantResearch AI",
    "category": "Quantitative finance",
    "description": "Developed a systematic equity research platform combining factor engineering, financial machine learning, frozen champion-challenger model monitoring, prospective forecast registration, risk-constrained portfolio optimization and an interactive stock research explorer covering 240 Indian equities.",
    "stack": [
      "Python",
      "DuckDB",
      "Financial ML",
      "Factor Research",
      "Time Series",
      "Backtesting",
      "Risk Optimization"
    ],
    "evidence": [
      {
        "value": "240",
        "label": "Equity research universe"
      },
      {
        "value": "239/240",
        "label": "Market data coverage · 22 Dec 2026"
      },
      {
        "value": "234",
        "label": "Valid research forecasts · 22 Dec 2026"
      },
      {
        "value": "20",
        "label": "Current forecast horizon (trading sessions)"
      },
      {
        "value": "47",
        "label": "Optimizer candidates · 22 Dec 2026"
      },
      {
        "value": "603/603",
        "label": "Tests passed · earlier 50-equity checkpoint"
      }
    ],
    "application": "Applicable to systematic financial research, equity screening, financial data engineering, model validation and portfolio risk research. V1 remains the incumbent; V2 is shadow-only. Prospective returns are not verified, and no real-money trades have been executed. The backend is refreshed manually.",
    "status": "Interactive research dashboard · Ongoing validation",
    "link": "https://mynk724.github.io/QuantResearch-AI/"
  },
  {
    "title": "Financial Sentiment Analysis",
    "category": "Machine learning",
    "description": "Developed a financial text classification pipeline comparing statistical NLP methods with domain-specific transformer models for financial sentiment classification.",
    "stack": [
      "Python",
      "FinBERT",
      "Transformers",
      "TF-IDF",
      "NLP"
    ],
    "evidence": [
      {
        "value": "87.71%",
        "label": "FinBERT evaluation accuracy (project-reported)"
      },
      {
        "value": "0.8683",
        "label": "Macro F1 score (project-reported)"
      },
      {
        "value": "968",
        "label": "Evaluation samples"
      }
    ],
    "application": "Applicable to financial news analytics, document classification and sentiment monitoring.",
    "status": "Research experiment · Public notebook is incomplete",
    "link": "https://github.com/Mynk724/financial-news-sentimental-analysis"
  },
  {
    "title": "India Recession Predictor",
    "category": "Quantitative finance",
    "description": "Developed a macroeconomic risk research system combining economic indicators, financial NLP and retrieval-augmented AI agents.",
    "stack": [
      "Python",
      "Random Forest",
      "FinBERT",
      "FAISS",
      "RAG",
      "Flask",
      "PostgreSQL"
    ],
    "evidence": [
      {
        "value": "314",
        "label": "Monthly observations"
      },
      {
        "value": "52",
        "label": "Dataset features"
      },
      {
        "value": "5",
        "label": "Specialist RAG agents"
      }
    ],
    "application": "Applicable to economic research, financial document analysis and macroeconomic monitoring.",
    "status": "Research project",
    "link": ""
  },
  {
    "title": "Bankruptcy Early Warning System",
    "category": "Machine learning",
    "description": "Developed predictive models to identify corporate financial distress using imbalanced classification techniques and threshold-based evaluation.",
    "stack": [
      "Python",
      "XGBoost",
      "Random Forest",
      "Logistic Regression"
    ],
    "evidence": [
      {
        "value": "0.9365",
        "label": "Random Forest out-of-fold ROC-AUC"
      },
      {
        "value": "0.4167",
        "label": "XGBoost out-of-fold PR-AUC"
      }
    ],
    "application": "Applicable to credit-risk research, financial screening and predictive analytics.",
    "status": "Research project",
    "link": ""
  },
  {
    "title": "Hybrid Fraud Detection",
    "category": "Machine learning",
    "description": "Developed an unsupervised anomaly detection framework combining autoencoder reconstruction errors and Isolation Forest methods to identify transactions requiring investigation.",
    "stack": [
      "Python",
      "Autoencoder",
      "Isolation Forest",
      "Anomaly Detection"
    ],
    "evidence": [
      {
        "value": "2,512",
        "label": "Transactions analysed"
      },
      {
        "value": "126",
        "label": "Observations flagged for review"
      },
      {
        "value": "95th",
        "label": "Percentile anomaly threshold"
      }
    ],
    "application": "Applicable to transaction monitoring, anomaly investigation and risk analytics.",
    "status": "Research project",
    "link": ""
  }
];

export const services = [
  {
    "title": "AI Agents & Business Automation",
    "url": "https://contra.com/s/gmZ6qYLM-custom-ai-agents-and-business-workflow-automation",
    "description": "Automate repetitive business processes with custom AI agents and structured workflows.",
    "deliverables": [
      "Custom AI agent workflows",
      "API and business-system integrations",
      "Quality assurance and escalation logic",
      "Technical documentation"
    ]
  },
  {
    "title": "Custom RAG Chatbots & Knowledge Assistants",
    "url": "https://contra.com/s/bUO2mULq-custom-rag-chatbots-and-ai-knowledge-assistants",
    "description": "Build AI assistants that answer questions using your own business documents and knowledge base.",
    "deliverables": [
      "Document ingestion and processing",
      "Vector database and retrieval pipeline",
      "Context-aware chatbot",
      "Retrieval and response evaluation"
    ]
  },
  {
    "title": "Python Automation & API Integration",
    "url": "https://contra.com/s/UZWmQQLc-python-automation-data-processing-and-api-integration",
    "description": "Reduce repetitive manual work through reliable Python scripts and data workflows.",
    "deliverables": [
      "Data extraction and transformation",
      "API integration",
      "Automated reporting",
      "Reusable Python scripts"
    ]
  },
  {
    "title": "Financial Analytics & Machine Learning",
    "description": "Transform financial and business datasets into research insights and predictive models.",
    "deliverables": [
      "Data analysis and visualization",
      "Predictive model development",
      "Statistical model evaluation",
      "Research documentation"
    ]
  }
];

