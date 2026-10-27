import {
    mobile,
    backend,
    creator,
    web,
    javascript,
    python,
    pytorch,
    opencv,
    ultralytics,
    numpy,
    pandas,
    rasa,
    tensorrt,
    langchain,
    langgraph,
    ollama,
    vllm,
    postgres,
    qdrant,
    celery,
    git,
    linux,
    docker,
    jenkins,
    aws,
    fastapi,
    mlflow,
    gradio,
    paddlepaddle,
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
    // Languages
    {
        name: "Python",
        icon: python,
    },
    {
        name: "JavaScript",
        icon: javascript,
    },
    // AI / ML
    {
        name: "PyTorch",
        icon: pytorch,
    },
    {
        name: "OpenCV",
        icon: opencv,
    },
    {
        name: "Ultralytics",
        icon: ultralytics,
    },
    {
        name: "NumPy",
        icon: numpy,
    },
    {
        name: "Pandas",
        icon: pandas,
    },
    {
        name: "Rasa",
        icon: rasa,
    },
    {
        name: "TensorRT",
        icon: tensorrt,
    },
    {
        name: "MLflow",
        icon: mlflow,
    },
    {
        name: "PaddleOCR",
        icon: paddlepaddle,
    },
    {
        name: "Gradio",
        icon: gradio,
    },
    // GenAI / LLMOps
    {
        name: "LangChain",
        icon: langchain,
    },
    {
        name: "LangGraph",
        icon: langgraph,
    },
    {
        name: "Ollama",
        icon: ollama,
    },
    {
        name: "vLLM",
        icon: vllm,
    },
    // Backend / Data
    {
        name: "FastAPI",
        icon: fastapi,
    },
    {
        name: "Postgres",
        icon: postgres,
    },
    {
        name: "Qdrant",
        icon: qdrant,
    },
    {
        name: "Celery",
        icon: celery,
    },
    // DevOps / Infra
    {
        name: "git",
        icon: git,
    },
    {
        name: "Linux",
        icon: linux,
    },
    {
        name: "docker",
        icon: docker,
    },
    {
        name: "Jenkins",
        icon: jenkins,
    },
    {
        name: "AWS",
        icon: aws,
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
        name: "TOEIC Certificate",
        description: "Overall score: 975/990",
        image: toeic,
    },
    {
        name: "Claude 101",
        description: "Anthropic — Claude fundamentals",
        image: claude101,
    },
    {
        name: "Claude Code 101",
        description: "Anthropic — Claude Code fundamentals",
        image: claudecode101,
    },
];

const projects = [
    {
        name: "Unified Enterprise Agentic Platform for Sales",
        description:
            "An enterprise agentic AI platform that turns a sales opportunity's CRM data and attached documents into grounded, fully-citeable sales intelligence. Multiple specialized LLM agents (\"rooms\") run over a single deal's dossier — every claim traceable back to its source, with no ungrounded generation.",
        reposibility: [
            "Designed the end-to-end agentic architecture: four role-specialized conversational rooms streamed over SSE from one deterministically-built deal dossier",
            "Built a RAG-free deterministic context pipeline with per-fact citations to eliminate hallucination risk",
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
        source_code_link: "https://github.com/",
    },
    {
        name: "Handwritten Math OCR & Grading Engine",
        description:
            "An end-to-end automated grading engine that reads students' handwritten mathematics answers directly from page images and marks them against the rubric. A vision-language model transcribes and awards marks in one pass; a deterministic layer arbitrates the governing error type and computes the final result, with per-step bounding boxes for annotation.",
        reposibility: [
            "Architected a two-call grading pipeline (vision grade → text-only error classification) backed by a deterministic arbitration layer",
            "Reduced inference cost & latency via content-hash cache, prompt-prefix caching, image downscaling, and OpenAI Batch API (50% discount)",
            "Engineered step-level localization to ground each graded step to a bounding box on the handwritten page",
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
        source_code_link: "https://github.com/",
    },
    {
        name: "Unified Enterprise AI Search & Knowledge Discovery",
        description:
            "An enterprise unified search platform for multi-modal querying across structured relational databases and massive unstructured datasets (PDFs, Office docs, images). A natural-language interface over advanced LLMs delivers high-accuracy, low-latency internal knowledge discovery.",
        reposibility: [
            "Architected a hybrid retrieval engine routing queries between Text2SQL (structured) and semantic search (unstructured)",
            "Reduced VRAM footprint by 40% while maximizing throughput via AWQ quantization and optimized vLLM deployment",
            "Engineered a multi-stage ingestion pipeline with automated OCR, semantic parsing, and deduplication",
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
        source_code_link: "https://github.com/",
    },
    {
        name: "AI-Powered Tool Inventory Monitoring System",
        description:
            "An intelligent computer-vision solution for automated inventory tracking of industrial tool drawers. Instance segmentation and object detection identify missing or misplaced tools in real-time from captured images, ensuring operational safety and tool accountability across manufacturing facilities.",
        reposibility: [
            "Achieved 95%+ detection/segmentation accuracy via a multi-model ensemble robust to challenging lighting",
            "Reduced manual tool-auditing time by 85% with an automated real-time inference pipeline and visual feedback",
            "Established a full MLOps pipeline: annotation, experiment tracking, and version control",
            "Built a synthetic-data generation framework (3x more samples) to overcome small-dataset constraints",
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
        source_code_link: "https://github.com/",
    },
    {
        name: "Real-Time Rock Fragment Size Analysis",
        description:
            "A real-time AI solution for analyzing rock fragment sizes from live video streams. The system detects when material is being transported, segments individual rocks, and computes real-world dimensions to flag oversized fragments — alerting operators of anomalies instantly.",
        reposibility: [
            "Developed the pipeline combining instance segmentation with perspective-transformation/calibration for accurate size calculation",
            "Achieved 90% accuracy classifying fragment sizes and detecting oversized anomalies",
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
        source_code_link: "https://github.com/",
    },
    {
        name: "Multi-Tenant RAG Marketing Chatbot Platform",
        description:
            "An enterprise conversational-AI platform (a sub-module of a larger marketing campaign system) enabling businesses to rapidly deploy custom marketing chatbots. A Retrieval-Augmented Generation architecture grounds responses in proprietary knowledge bases, with secure data isolation across multiple tenants.",
        reposibility: [
            "Architected an end-to-end RAG pipeline integrating LLMs with vector databases and proprietary knowledge bases",
            "Maintained 99.5% uptime and strict data isolation across simultaneous tenant instances",
            "Improved response accuracy 40% and reduced hallucination 65% via vector search + LLM reasoning",
            "Engineered RESTful APIs for conversation/session management and external marketing webhook integrations",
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
        source_code_link: "https://github.com/",
    },
    {
        name: "Enterprise Self-Service NLP Chatbot Platform",
        description:
            "A high-availability self-service platform enabling Marketing and Retail departments to independently create and deploy custom NLP chatbots to enhance customer care and sales operations.",
        reposibility: [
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
        source_code_link: "https://github.com/",
    },
    {
        name: "Automatic-Parking System (ALPR)",
        description:
            "A real-time system that automatically identifies employee vehicle license plates (ALPR), controls the security fence, and provides simultaneous audio/visual notification of entry and exit events.",
        reposibility: [
            "Designed the full system architecture integrating RTSP video feeds with backend access-control APIs",
            "Developed custom deep-learning models for vehicle/plate detection and character recognition",
            "Achieved 97.5% plate-recognition accuracy under varying lighting and weather",
            "Optimized the model for low-latency (<150ms) inference on NVIDIA Jetson for instant barrier operation",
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
        source_code_link: "https://github.com/",
    },
    {
        name: "Facial Recognition Attendance System",
        description:
            "A high-accuracy system for automated employee timekeeping, capable of simultaneous real-time facial recognition for multiple users without requiring direct camera focus. It records entry/exit events and logs history for workforce management.",
        reposibility: [
            "Architected the large-scale solution integrating real-time RTSP streams with the timekeeping backend",
            "Implemented a robust face-detection pipeline with a state-of-the-art ArcFace vector-encoding model",
            "Achieved 99% recognition accuracy and processed multiple users simultaneously in real-time",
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
        source_code_link: "https://github.com/",
    },
];

export { services, technologies, experiences, certificates, projects };
