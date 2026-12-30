import {
    mobile,
    backend,
    creator,
    web,
    thaco,
    techvify,
    anpr,
    cbp,
    face,
    toeic,
    claude101,
    claudecode101,
    dealHealth,
    smartMath,
    knowledgeSearch,
    toolsDetection,
    rockSegmentation,
    ragChatbot,
} from "../assets";
import sts from "../assets/company/sts.png";
import ai103 from "../assets/certificates/ai-103.png";

export const navLinks = [
    {
        id: "about",
        title: "About",
    },
    {
        id: "education",
        title: "Education",
    },
    {
        id: "experience",
        title: "Experience",
    },
    {
        id: "skills",
        title: "Skills",
    },
    {
        id: "projects",
        title: "Projects",
    },
    {
        id: "certificates",
        title: "Certificates",
    },
    {
        id: "contact",
        title: "Contact",
    },
];

const services = [
    {
        title: "Generative AI / LLMOps",
        icon: mobile,
    },
    {
        title: "Computer Vision",
        icon: creator,
    },
    {
        title: "Agentic Systems",
        icon: web,
    },
    {
        title: "MLOps / Deployment",
        icon: backend,
    },
];

const technologies = [
    {
        name: "Programming & Automation",
        skills: ["Python", "JavaScript", "Bash / Shell", "Batch jobs", "Cron"],
    },
    {
        name: "Generative AI & LLMOps",
        skills: [
            "LangChain", "LangGraph", "Microsoft Agent Framework", "Rasa",
            "vLLM", "Ollama", "GGUF", "AWQ", "Text2SQL", "Prompt engineering",
            "Langfuse",
        ],
    },
    {
        name: "Data Intelligence",
        skills: [
            "Docling", "Tesseract OCR", "PaddleOCR", "Semantic and structure-aware chunking",
            "Deduplication", "Knowledge base ingestion", "NumPy", "Pandas",
        ],
    },
    {
        name: "Computer Vision & MLOps",
        skills: ["PyTorch", "OpenCV", "Ultralytics", "MLflow", "NVIDIA TensorRT", "NVIDIA Jetson"],
    },
    {
        name: "Backend & Databases",
        skills: ["FastAPI", "Gradio", "Celery", "PostgreSQL", "MS SQL Server", "Oracle", "Redis", "Qdrant", "Neo4j"],
    },
    {
        name: "Deployment & Infrastructure",
        skills: ["Docker", "Docker Compose", "Jenkins", "GitHub", "Bitbucket", "Git", "Linux", "Windows Server", "AWS EC2", "Azure"],
    },
];

const experiences = [
    {
        title: "AI Engineer (Team Leader)",
        company_name: "R&D Center, THACO INDUSTRIES",
        icon: thaco,
        iconBg: "#383E56",
        date: "June 2022 - June 2024",
        points: [
            "Researched and developed AI solutions for the automotive and manufacturing industry: object detection, instance segmentation, and facial recognition for industrial use cases.",
            "Built and deployed real-time computer vision pipelines on edge/embedded devices (NVIDIA Jetson) optimized with NVIDIA TensorRT.",
            "Developed self-service NLP chatbot platforms for customer care and sales using Rasa, Ollama, and RAG.",
            "Implemented CI/CD pipelines (Jenkins + ArgoCD + Kubernetes) and monitoring to ensure high availability and scalability.",
            "Supervised and mentored a team of 3 junior engineers; authored technical documentation and onboarding guides.",
        ],
        projects: [
            "High-Accuracy Facial Recognition Attendance System",
            "Automatic-Parking System (ALPR)",
            "Enterprise Self-Service NLP Chatbot Platform",
        ],
    },
    {
        title: "AI Engineer",
        company_name: "Techvify Software Danang",
        icon: techvify,
        iconBg: "#E6DEDD",
        date: "June 2024 - December 2025",
        points: [
            "Developing ai-based programs for company's clients, including object detection, image classification, and natural language processing.",
            "Developing APIs for web applications, mobile applications, ... using NodeJS, NestJS, GraphQL, MongoDB and other related technologies.",
            "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
            "Participating in code reviews and providing constructive feedback to other developers.",
        ],
        projects: [
            "Personal Protective Equipment (PPE) Recognition Program",
            "Real-Time Industrial Rock Fragment Size Analysis System",
            "Multi-Tenant RAG-Powered Marketing Chatbot Platform",
        ],
    },
    {
        title: "AI Engineer",
        company_name: "Saigon Technology (STS)",
        icon: sts,
        iconClassName: "bg-white p-1 sm:p-1.5",
        iconBg: "#E6DEDD",
        date: "December 2025 - Present",
        points: [
            "Architected enterprise-grade Generative AI systems: agentic multi-agent platforms (LangChain / LangGraph), RAG-free deterministic context pipelines, and Text2SQL hybrid retrieval.",
            "Optimized large-scale model deployment for production — AWQ quantization and vLLM self-hosting, cutting VRAM footprint ~40% for high-concurrency serving.",
            "Engineered data-intelligence pipelines: structure-aware document parsing (Docling), OCR (PaddleOCR/Tesseract), semantic chunking, and deduplication for knowledge-base ingestion.",
            "Delivered real-time industrial computer vision systems with full MLOps lifecycle (MLflow, Label Studio).",
            "Built observability and guardrail stacks — Langfuse tracing, PII redaction, content moderation, and cost/credit controls.",
        ],
        projects: [
            "Unified Enterprise Agentic Platform for Sales Opportunity Optimization",
            "Handwritten Mathematical OCR & Automated Grading Engine",
            "Unified Enterprise AI Search & Knowledge Discovery",
            "AI-Powered Tool Inventory Monitoring System",
        ],
    },
];

const certificates = [
    {
        name: "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
        description: "Microsoft • AI-103",
        image: ai103,
        verificationUrl: "https://learn.microsoft.com/api/credentials/share/en-us/NguyenVoXuanDai-6680/35113A93F894AC7B?sharingId=A08608C4571A53A2",
    },
    {
        name: "TOEIC Certificate",
        description: "Overall score: 975/990",
        image: toeic,
    },
    {
        name: "Claude 101",
        description: "Anthropic — Claude fundamentals",
        image: claude101,
        verificationUrl: "https://verify.skilljar.com/c/eov8sdk9psz2",
    },
    {
        name: "Claude Code 101",
        description: "Anthropic — Claude Code fundamentals",
        image: claudecode101,
        verificationUrl: "https://verify.skilljar.com/c/eso5ku8ur249",
    },

];

const projects = [
    {
        name: "Unified Enterprise Agentic Platform for Sales",
        period: "August 2026 – Present",
        highlight: "Source-linked sales insights",
        description:
            "An enterprise agentic AI platform that turns a sales opportunity's CRM data and attached documents into grounded, fully-citeable sales intelligence. Multiple specialized LLM agents (\"rooms\") run over a single deal's dossier. The platform links generated insights to their sources.",
        achievements: [
            "Made sales insights traceable to CRM fields and source documents through per-fact citations.",
            "Delivered deal-health scoring, work plans, and forecast-difference analysis through a multi-stage assessment engine.",
        ],
        responsibilities: [
            "Designed the end-to-end agentic architecture: four role-specialized conversational rooms streamed over SSE from one deterministically-built deal dossier",
            "Built a RAG-free deterministic context pipeline with per-fact citations to link generated insights to the CRM fields and documents that support them",
            "Engineered a structure-aware ingestion service (parsing, chunking, citation/ledger generation) for lossless document understanding",
            "Implemented the guardrail & observability stack: PII anonymization, moderation, credit-limit enforcement, and Langfuse tracing",
        ],
        tags: [
            { name: "python", color: "blue-text-gradient" },
            { name: "langgraph", color: "green-text-gradient" },
            { name: "fastapi", color: "pink-text-gradient" },
            { name: "docling", color: "orange-text-gradient" },
            { name: "pgvector", color: "white-text-gradient" },
            { name: "langfuse", color: "blue-text-gradient" },
            { name: "aws", color: "green-text-gradient" },
        ],
        image: dealHealth,
    },
    {
        name: "Handwritten Math OCR & Grading Engine",
        period: "May 2026 – Present",
        highlight: "More consistent rubric grading",
        description:
            "An end-to-end automated grading engine that reads students' handwritten mathematics answers directly from page images and marks them against the rubric. A vision-language model transcribes and awards marks in one pass; a second stage classifies errors against a teacher-authored taxonomy and a deterministic layer computes the final result, with per-step bounding boxes for annotation.",
        achievements: [
            "Improved marking consistency by enforcing mark and error rules and resolving errors against a teacher-authored taxonomy.",
            "Reduced inference cost and latency with caching and image preprocessing. Used the OpenAI Batch API at a 50% discount for bulk evaluation.",
        ],
        responsibilities: [
            "Architected a two-call grading pipeline (vision grade → text-only error classification) backed by a deterministic arbitration layer",
            "Engineered step-level localization to ground each graded step to a bounding box on the handwritten page",
            "Built a rubric ingestion pipeline that extracts question papers and answer keys and checks them against each other",
            "Built a multi-layer evaluation framework: ground-truth audits and LLM-as-judge A/B regression across prompt versions",
        ],
        tags: [
            { name: "python", color: "blue-text-gradient" },
            { name: "agno", color: "green-text-gradient" },
            { name: "fastapi", color: "pink-text-gradient" },
            { name: "vision-llm", color: "orange-text-gradient" },
            { name: "supabase", color: "white-text-gradient" },
            { name: "langfuse", color: "blue-text-gradient" },
        ],
        image: smartMath,
    },
    {
        name: "Unified Enterprise AI Search & Knowledge Discovery",
        period: "January 2026 – May 2026",
        highlight: "40% lower VRAM footprint",
        description:
            "An enterprise unified search platform for multi-modal querying across structured relational databases and massive unstructured datasets (PDFs, Office docs, images). A natural-language interface over advanced LLMs delivers high-accuracy, low-latency internal knowledge discovery.",
        achievements: [
            "Reduced the model's VRAM footprint by 40% through AWQ quantization and vLLM deployment.",
            "Improved retrieval coverage by combining Text2SQL and semantic search, with SQL-based verification and Langfuse metrics.",
        ],
        responsibilities: [
            "Architected a hybrid retrieval engine routing queries between Text2SQL (structured) and semantic search (unstructured)",
            "Engineered a multi-stage ingestion pipeline with automated OCR, semantic parsing, and deduplication",
            "Built the vLLM serving infrastructure and custom AWQ quantization workflow",
            "Implemented a rigorous evaluation framework with SQL-based verification and Langfuse metrics",
        ],
        tags: [
            { name: "python", color: "blue-text-gradient" },
            { name: "vllm", color: "green-text-gradient" },
            { name: "langgraph", color: "pink-text-gradient" },
            { name: "text2sql", color: "orange-text-gradient" },
            { name: "qdrant", color: "white-text-gradient" },
            { name: "paddleocr", color: "blue-text-gradient" },
            { name: "docling", color: "green-text-gradient" },
        ],
        image: knowledgeSearch,
    },
    {
        name: "AI-Powered Tool Inventory Monitoring System",
        period: "December 2025 – January 2026",
        highlight: "85% less manual auditing time",
        description:
            "An intelligent computer-vision solution for automated inventory tracking of industrial tool drawers. Instance segmentation and object detection identify missing or misplaced tools in real-time from captured images, ensuring operational safety and tool accountability across manufacturing facilities.",
        achievements: [
            "Achieved 95%+ tool detection and segmentation accuracy and cut manual auditing time by 85%.",
            "Tripled the training samples through synthetic data generation.",
        ],
        responsibilities: [
            "Established a full MLOps pipeline: annotation, experiment tracking, and version control",
            "Built a TensorRT-accelerated inference pipeline with flexible model switching and real-time visual alerts",
            "Built a synthetic-data generation framework to overcome small-dataset constraints",
        ],
        tags: [
            { name: "python", color: "blue-text-gradient" },
            { name: "ultralytics", color: "green-text-gradient" },
            { name: "sam", color: "pink-text-gradient" },
            { name: "groundingdino", color: "orange-text-gradient" },
            { name: "mlflow", color: "white-text-gradient" },
            { name: "tensorrt", color: "blue-text-gradient" },
            { name: "aws", color: "green-text-gradient" },
        ],
        image: toolsDetection,
    },
    {
        name: "Real-Time Rock Fragment Size Analysis",
        period: "June 2025 – December 2025",
        highlight: "90% accuracy on fragment sizing",
        description:
            "A real-time AI solution for analyzing rock fragment sizes from live video streams. The system detects when material is being transported, segments individual rocks, and computes real-world dimensions to flag oversized fragments — alerting operators of anomalies instantly.",
        achievements: [
            "Achieved 90% accuracy in classifying fragment sizes and detecting oversized anomalies.",
            "Used real-time alerts to reduce downstream equipment damage and operational downtime.",
        ],
        responsibilities: [
            "Developed the pipeline combining instance segmentation with perspective-transformation/calibration for accurate size calculation",
            "Integrated the detection app with an ESP32 microcontroller via Bluetooth to trigger physical indicator lights",
            "Engineered remote monitoring via a LoRaWAN logging mechanism and comprehensive MLOps logging",
        ],
        tags: [
            { name: "python", color: "blue-text-gradient" },
            { name: "ultralytics", color: "green-text-gradient" },
            { name: "tensorrt", color: "pink-text-gradient" },
            { name: "opencv", color: "orange-text-gradient" },
            { name: "jetson", color: "white-text-gradient" },
            { name: "lorawan", color: "blue-text-gradient" },
        ],
        image: rockSegmentation,
    },
    {
        name: "Multi-Tenant RAG Marketing Chatbot Platform",
        period: "January 2025 – June 2025",
        highlight: "99.5% uptime across isolated tenants",
        description:
            "An enterprise conversational-AI platform (a sub-module of a larger marketing campaign system) enabling businesses to rapidly deploy custom marketing chatbots. A Retrieval-Augmented Generation architecture grounds responses in proprietary knowledge bases, with secure data isolation across multiple tenants.",
        achievements: [
            "Maintained 99.5% uptime across isolated tenant instances.",
            "Improved response accuracy by 40% and reduced hallucination rates by 65%.",
        ],
        responsibilities: [
            "Architected an end-to-end RAG pipeline integrating LLMs with vector databases and proprietary knowledge bases",
            "Engineered RESTful APIs for conversation/session management and external marketing webhook integrations",
            "Built a knowledge-base ingestion pipeline for chunking, metadata extraction, and embeddings",
        ],
        tags: [
            { name: "python", color: "blue-text-gradient" },
            { name: "langchain", color: "green-text-gradient" },
            { name: "ollama", color: "pink-text-gradient" },
            { name: "qdrant", color: "orange-text-gradient" },
            { name: "fastapi", color: "white-text-gradient" },
            { name: "postgres", color: "blue-text-gradient" },
        ],
        image: ragChatbot,
    },
    {
        name: "Enterprise Self-Service NLP Chatbot Platform",
        period: "2024",
        highlight: "99.9% uptime during peak hours",
        description:
            "A high-availability self-service platform enabling Marketing and Retail departments to independently create and deploy custom NLP chatbots to enhance customer care and sales operations.",
        achievements: [
            "Achieved 99.9% uptime during peak operating hours and cut chatbot time to market by 50%.",
            "Deployed a prototype that handled 30% of initial customer inquiries.",
        ],
        responsibilities: [
            "Architected the microservices platform for high availability, horizontal/vertical scaling, and multi-tenancy",
            "Developed core backend APIs for chatbot creation, integration, and deployment with Django REST Framework",
            "Implemented the CI/CD pipeline (Jenkins + ArgoCD + Kubernetes) and logging/monitoring",
            "Designed the NLP model foundation for rapid demo and production chatbot development",
        ],
        tags: [
            { name: "python", color: "blue-text-gradient" },
            { name: "rasa", color: "green-text-gradient" },
            { name: "ollama", color: "pink-text-gradient" },
            { name: "rag", color: "orange-text-gradient" },
            { name: "kubernetes", color: "white-text-gradient" },
            { name: "jenkins", color: "blue-text-gradient" },
            { name: "argocd", color: "green-text-gradient" },
        ],
        image: cbp,
    },
    {
        name: "Automatic-Parking System (ALPR)",
        period: "2024",
        highlight: "97.5% license plate recognition accuracy",
        description:
            "A real-time system that automatically identifies employee vehicle license plates (ALPR), controls the security fence, and provides simultaneous audio/visual notification of entry and exit events.",
        achievements: [
            "Achieved 97.5% plate recognition accuracy and kept end-to-end latency below 150 ms.",
            "Cut employee entry and exit time to one-fifth of the previous duration.",
        ],
        responsibilities: [
            "Designed the full system architecture integrating RTSP video feeds with backend access-control APIs",
            "Developed custom deep-learning models for vehicle/plate detection and character recognition",
            "Optimized the model for low-latency inference on NVIDIA Jetson for instant barrier operation",
        ],
        tags: [
            { name: "python", color: "blue-text-gradient" },
            { name: "ultralytics", color: "green-text-gradient" },
            { name: "tensorrt", color: "pink-text-gradient" },
            { name: "opencv", color: "orange-text-gradient" },
            { name: "jetson", color: "white-text-gradient" },
            { name: "docker", color: "blue-text-gradient" },
        ],
        image: anpr,
    },
    {
        name: "Facial Recognition Attendance System",
        period: "2022",
        highlight: "99% facial recognition accuracy",
        description:
            "A high-accuracy system for automated employee timekeeping, capable of simultaneous real-time facial recognition for multiple users without requiring direct camera focus. It records entry/exit events and logs history for workforce management.",
        achievements: [
            "Achieved 99% facial recognition accuracy while processing multiple employees in real time.",
        ],
        responsibilities: [
            "Architected the large-scale solution integrating real-time RTSP streams with the timekeeping backend",
            "Implemented a robust face-detection pipeline with a state-of-the-art ArcFace vector-encoding model",
            "Ensured data security and privacy compliance when integrating with HR APIs and historical storage",
        ],
        tags: [
            { name: "python", color: "blue-text-gradient" },
            { name: "ultralytics", color: "green-text-gradient" },
            { name: "arcface", color: "pink-text-gradient" },
            { name: "faiss", color: "orange-text-gradient" },
            { name: "tensorrt", color: "white-text-gradient" },
            { name: "jetson", color: "blue-text-gradient" },
        ],
        image: face,
    },
];

export { services, technologies, experiences, certificates, projects };
