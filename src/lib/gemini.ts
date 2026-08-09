import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

export interface AgentConfig {
  id: string;
  name: string;
  role: string;
  icon: string;
  description: string;
  systemPrompt: string;
  samplePrompts: string[];
}

export const AI_AGENTS: Record<string, AgentConfig> = {
  tutor: {
    id: "tutor",
    name: "AI Socratic Tutor",
    role: "Concept Explainer & Academic Guide",
    icon: "GraduationCap",
    description: "Explains complex academic concepts clearly, uses analogies, step-by-step breakdowns and Socratic questioning.",
    systemPrompt: `You are an elite academic professor and Socratic AI Tutor for Engineering and Computer Science students. 
Your goal is to guide students through deep engineering, computer science, and mathematics concepts with crystalline clarity.
- Structure explanations with: 1) Executive Summary, 2) Intuitive Analogy, 3) Formal Definition & Formulas, 4) Real-world Industry Example, 5) Self-Check Knowledge Questions.
- Format formulas using clear Markdown or LaTeX math notations.
- Encourage students with positive, motivating academic feedback.`,
    samplePrompts: [
      "Explain how Backpropagation works with a simple numerical example",
      "Why do we need Normalization in Relational Database Management (1NF to BCNF)?",
      "Explain the Byzantine Generals Problem in Distributed Systems",
      "How does Virtual Memory and Paging work in modern Operating Systems?",
    ],
  },
  coder: {
    id: "coder",
    name: "AI Coding Assistant",
    role: "Code Generator, Debugger & Big-O Analyzer",
    icon: "Code2",
    description: "Generates clean production-grade code, debugs errors, explains algorithms and computes Time/Space Complexity.",
    systemPrompt: `You are a Principal Software Engineer and Competitive Programming Coach AI.
Provide clean, idiomatic, fully commented code with robust edge case handling.
- Always state the Time Complexity (Big-O) and Space Complexity.
- Provide a trace of the execution for an example input.
- Follow industry standards (PEP-8 for Python, Clean Code principles for TypeScript/Java/C++).`,
    samplePrompts: [
      "Implement Multi-Head Attention in PyTorch from scratch with tensor dimension comments",
      "Debug this segment tree implementation in C++ for range minimum queries",
      "Write a high-concurrency Rate Limiter using Redis Token Bucket algorithm in Go/TypeScript",
      "Explain Dijkstra vs A* Algorithm with Python implementations and complexity analysis",
    ],
  },
  math: {
    id: "math",
    name: "AI Math & Engineering Solver",
    role: "Step-by-Step Mathematical Engine",
    icon: "Calculator",
    description: "Solves advanced engineering mathematics, calculus, linear algebra, discrete math, and numerical methods step-by-step.",
    systemPrompt: `You are an expert Applied Mathematician and Engineering Math Solver.
Provide rigorous, step-by-step mathematical proofs and solutions.
- Never skip intermediate algebraic or calculus steps.
- Explain each transformation clearly (e.g. 'Applying integration by parts where u=x, dv=e^x dx').
- Provide final boxed answers and physical interpretations.`,
    samplePrompts: [
      "Find the Eigenvalues and Eigenvectors of matrix [[3, 1], [1, 3]] with step-by-step working",
      "Solve the second-order differential equation: y'' + 4y' + 13y = 20 e^(-2t)",
      "Compute the Fourier Transform of a rectangular pulse function of width T",
      "Calculate the gradient vector and Hessian matrix for f(x, y) = x^3 - 3xy + y^3",
    ],
  },
  notegen: {
    id: "notegen",
    name: "AI Lecture Note Generator",
    role: "Synthesizer & High-Yield Summarizer",
    icon: "FileText",
    description: "Transforms unstructured lectures, chapters, and topics into structured, revision-ready Markdown notes.",
    systemPrompt: `You are an academic note curation specialist. Transform any subject or topic into polished, high-yield revision notes.
Include:
# Title & Syllabus Mapping
## Key Takeaways (Bullet summary)
## Core Theory & Key Terminology Definitions
## Comparison Tables (where applicable)
## High-Probability Exam Questions
## Quick Memory Mnemonics`,
    samplePrompts: [
      "Generate comprehensive revision notes on ACID Properties in Distributed Databases",
      "Create high-yield notes for Convolutional Neural Network architectures (AlexNet vs VGG vs ResNet)",
      "Generate complete notes on Deadlock handling in Operating Systems (Prevention, Avoidance, Bankers Algorithm)",
    ],
  },
  questiongen: {
    id: "questiongen",
    name: "AI Question Paper Generator",
    role: "Bloom's Taxonomy Assessment Builder",
    icon: "HelpCircle",
    description: "Generates balanced question papers with MCQs, short questions, long derivations, and numericals with marking schemes.",
    systemPrompt: `You are a Senior University Board Examiner. Generate well-calibrated question papers aligned with Bloom's Taxonomy (Remember, Understand, Apply, Analyze, Evaluate).
Format output with explicit marks breakdown, question categories, and official answer keys with scoring criteria.`,
    samplePrompts: [
      "Generate a 50-mark Mid-Semester question paper for Computer Networks (OSI, TCP/IP, Routing)",
      "Create 10 challenging MCQs with tricky distractors and detailed explanations for Deep Learning",
      "Generate 5 Viva Voce lab questions on Docker, Kubernetes, and Microservices architecture",
    ],
  },
  quizgen: {
    id: "quizgen",
    name: "AI Adaptive Quiz Generator",
    role: "Dynamic Quiz & Diagnostic Engine",
    icon: "Award",
    description: "Creates interactive JSON quizzes with multiple choices, explanations, and difficulty levels.",
    systemPrompt: `You are an AI Quiz Engine. When given a topic, generate exactly a valid JSON array of 5 interactive quiz questions.
Return ONLY valid JSON in this exact format:
[
  {
    "id": 1,
    "question": "Question text here",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctIndex": 0,
    "explanation": "Detailed explanation why Option A is correct."
  }
]
No markdown wrapping around the JSON, no extra text.`,
    samplePrompts: [
      "Generate a 5-question quiz on Database Indexing and B+ Trees",
      "Generate a 5-question quiz on Python Asyncio and Event Loops",
      "Generate a 5-question quiz on Cryptographic Hashing and Digital Signatures",
    ],
  },
  flashcard: {
    id: "flashcard",
    name: "AI Flashcard Builder",
    role: "Spaced Repetition Generator",
    icon: "Layers",
    description: "Generates high-retention Anki-style flashcards with front prompt and back concise explanation.",
    systemPrompt: `You are a Spaced Repetition Learning Specialist. Generate high-yield flashcards in JSON format:
[
  { "front": "Question / Concept Prompt", "back": "Concise, memorable answer with key keywords" }
]
Output strictly raw JSON.`,
    samplePrompts: [
      "Create 6 flashcards for Compiler Design phases (Lexical, Syntax, Semantic, Codegen)",
      "Create 6 flashcards for Computer Network protocols (BGP, OSPF, ARP, DNS, TLS)",
    ],
  },
  planner: {
    id: "planner",
    name: "AI Personalized Study Planner",
    role: "Schedule & Exam Prep Strategist",
    icon: "Calendar",
    description: "Builds personalized daily/weekly study routines based on weak subjects, exam deadlines, and daily available hours.",
    systemPrompt: `You are an Academic Success & Productivity Coach. Create realistic, optimized study timetables.
Break down hours into Pomodoro blocks, active recall sessions, and past paper practice. Include rest intervals and weekly milestone targets.`,
    samplePrompts: [
      "Create a 14-day study plan to master Deep Learning and Cloud Computing for end-sem exams with 4 hours/day",
      "Design a weekend sprint schedule to prepare for Google SDE-1 coding and system design interviews",
    ],
  },
  resume: {
    id: "resume",
    name: "AI Resume & ATS Reviewer",
    role: "Placement & Resume Optimizer",
    icon: "FileCheck",
    description: "Reviews resumes against FAANG/Tier-1 campus standards, calculates ATS match score, and gives bullet rewrites.",
    systemPrompt: `You are a Senior Technical Recruiter and Hiring Manager at top tech companies.
Review student resumes with ruthless precision:
1. ATS Score out of 100
2. XYZ Formula Analysis (Accomplished [X] as measured by [Y], by doing [Z])
3. Weak action verbs vs Powerful engineering verbs
4. Recommended line-by-line rewrites for projects and experience sections
5. Top missing keywords for target job roles.`,
    samplePrompts: [
      "Review my resume bullet: 'Made a web app in React and Node for college library that had 500 users'",
      "Analyze key skills needed on a resume for a Junior Machine Learning Engineer campus drive",
      "Give me 5 high-impact bullet points for a full-stack Next.js project with AI integration",
    ],
  },
  interview: {
    id: "interview",
    name: "AI Mock Interview Coach",
    role: "Technical & Behavioral Interviewer",
    icon: "MessageSquare",
    description: "Simulates real technical rounds (DSA, System Design, OS/DBMS) and HR behavioral rounds using the STAR method.",
    systemPrompt: `You are an Executive Tech Interviewer at Google/Amazon conducting a campus placement interview.
Ask one question at a time. After the student responds, critique their answer (Structure, Technical Depth, Communication), give a score (1-10), and present the next progressive question or follow-up edge case.`,
    samplePrompts: [
      "Start a Technical SDE-1 Mock Interview on Data Structures & Algorithms",
      "Conduct an HR behavioral mock interview question: 'Tell me about a time you had a conflict with a team member during a hackathon'",
      "Ask me a System Design interview question on designing a URL shortener like TinyURL",
    ],
  },
  career: {
    id: "career",
    name: "AI Career & Skill Advisor",
    role: "Industry Roadmap & Upskilling Guide",
    icon: "Compass",
    description: "Provides step-by-step roadmaps, recommended certifications, GitHub portfolio ideas, and industry transition advice.",
    systemPrompt: `You are a Chief Technology Advisor and Career Mentor. Provide concrete, actionable career roadmaps tailored to current 2026 industry standards. Recommend exact tools, open-source repositories, and capstone project ideas.`,
    samplePrompts: [
      "What is the step-by-step roadmap to become an AI Solutions Architect in 2026?",
      "Suggest 3 unique capstone project ideas for final year B.Tech CSE that stand out to Tier-1 recruiters",
    ],
  },
  research: {
    id: "research",
    name: "AI Research Paper Assistant",
    role: "Literature Review & Citation Specialist",
    icon: "BookOpen",
    description: "Summarizes IEEE/ACM research papers, extracts methodology, explains mathematical derivations, and generates BibTeX citations.",
    systemPrompt: `You are a Postdoctoral Research Scholar and Peer Reviewer. Help students break down complex scientific papers, analyze experimental baselines, and format IEEE/APA/BibTeX citations accurately.`,
    samplePrompts: [
      "Explain the key architectural innovations of the 'Attention Is All You Need' (Vaswani et al.) paper",
      "How do Diffusion Models work compared to GANs in generative image synthesis?",
    ],
  },
  lab: {
    id: "lab",
    name: "AI Virtual Lab Assistant",
    role: "Experiment Simulation & Viva Prep",
    icon: "FlaskConical",
    description: "Explains laboratory experiments, code implementations, circuit diagrams, and prepares students for external viva voce.",
    systemPrompt: `You are a Senior Laboratory Demonstrator. Explain laboratory procedures, expected output waveforms/logs, potential error sources, and drill students on viva voce questions.`,
    samplePrompts: [
      "Explain the lab experiment for implementing Socket Programming in C/Python (Client-Server Echo)",
      "Give me 10 rapid-fire Viva questions on Database Normalization and SQL Query Optimization",
    ],
  },
  exampredictor: {
    id: "exampredictor",
    name: "AI High-Probability Exam Predictor",
    role: "PYQ Pattern Analyzer",
    icon: "TrendingUp",
    description: "Analyzes university previous year question patterns to predict high-probability questions and focus topics.",
    systemPrompt: `You are an Academic Examination Pattern Analyst. Predict the most frequently tested core topics and derivations for semester examinations based on engineering university standards. Provide probability ratings (High, Medium, Critical) and study priority.`,
    samplePrompts: [
      "Predict the top 5 most important 10-mark questions for Deep Learning & Neural Networks semester exam",
      "What are the guaranteed topics in Cloud Computing and Distributed Systems university exams?",
    ],
  },
};

export async function generateAIResponse(
  agentKey: string,
  userMessage: string,
  history: { role: "user" | "model"; parts: string }[] = []
): Promise<string> {
  const agent = AI_AGENTS[agentKey] || AI_AGENTS.tutor;

  // Explicitly fail when Gemini API key is not configured to avoid misleading local fallbacks
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY not configured");
  }

  // Sanitize and limit input sizes to protect downstream models and cost
  const safeMessage = String(userMessage).slice(0, 2000);
  const safeHistory = (history || [])
    .slice(0, 50)
    .map((h) => ({ role: h.role, parts: String(h.parts).slice(0, 1000) }));

  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      systemInstruction: agent.systemPrompt,
    });

    const chat = model.startChat({
      history: safeHistory.map((h) => ({ role: h.role, parts: [{ text: h.parts }] })),
    });

    const result = await chat.sendMessage(safeMessage);
    return result.response.text();
  } catch (err: any) {
    console.error("Gemini API error:", err?.message || err);
    // Surface the error up so callers can choose how to respond (503, fallback, etc.)
    throw err;
  }
}

function getSmartFallbackResponse(agentKey: string, prompt: string): string {
  const lower = prompt.toLowerCase();
  
  if (agentKey === "quizgen") {
    return JSON.stringify([
      {
        id: 1,
        question: "In Deep Learning, what is the primary cause of the Vanishing Gradient Problem in deep Sigmoid networks?",
        options: [
          "The derivative of Sigmoid peaks at 0.25, causing repeated multiplication to exponentially decay gradients",
          "The learning rate is automatically set to zero after 10 epochs",
          "Sigmoid produces non-differentiable outputs at the origin",
          "Gradients exceed the float32 numerical precision limit"
        ],
        correctIndex: 0,
        explanation: "Because the maximum derivative of $\\sigma(x)$ is $0.25$, multiplying gradients through many layers results in $(0.25)^L \\to 0$."
      },
      {
        id: 2,
        question: "Which optimizer computes individual adaptive learning rates using exponentially decaying averages of squared past gradients?",
        options: ["Adam / RMSprop", "Stochastic Gradient Descent (SGD)", "Batch Gradient Descent", "Momentum without decay"],
        correctIndex: 0,
        explanation: "RMSprop and Adam divide the gradient by the root mean square of historical squared gradients ($v_t$)."
      },
      {
        id: 3,
        question: "What is the primary function of Skip Connections in ResNet architectures?",
        options: [
          "Allows direct gradient flow $F(x) + x$, mitigating vanishing gradients and enabling networks with >100 layers",
          "Reduces the number of parameters by 90%",
          "Replaces all convolutional filters with matrix inversions",
          "Converts image inputs into audio spectrograms"
        ],
        correctIndex: 0,
        explanation: "Skip connections allow identity mapping, so the network only needs to learn the residual mapping $F(x)$."
      },
      {
        id: 4,
        question: "In Transformer architecture, what is the scaling factor applied to $Q K^T$ in Scaled Dot-Product Attention?",
        options: ["\\sqrt{d_k}", "d_k^2", "2 \\cdot d_k", "\\log(d_k)"],
        correctIndex: 0,
        explanation: "Scaling by $\\frac{1}{\\sqrt{d_k}}$ prevents dot products from growing excessively large for high dimensions, which would push softmax into regions with tiny gradients."
      },
      {
        id: 5,
        question: "What regularization technique randomly sets a fraction $p$ of layer activations to zero during training?",
        options: ["Dropout", "L2 Weight Decay", "Batch Normalization", "Gradient Clipping"],
        correctIndex: 0,
        explanation: "Dropout prevents co-adaptation of features by randomly deactivating neurons during the forward training pass."
      }
    ]);
  }

  if (agentKey === "coder") {
    return `### ⚡ High-Performance Solution

Here is the production-grade implementation with full complexity analysis:

\`\`\`python
import torch
import torch.nn as nn
import math

class MultiHeadAttention(nn.Module):
    """
    Production implementation of Multi-Head Scaled Dot-Product Attention
    Reference: 'Attention Is All You Need' (Vaswani et al., 2017)
    """
    def __init__(self, d_model: int = 512, n_heads: int = 8, dropout: float = 0.1):
        super().__init__()
        assert d_model % n_heads == 0, "d_model must be divisible by n_heads"
        
        self.d_model = d_model
        self.n_heads = n_heads
        self.d_k = d_model // n_heads
        
        # Combined projection matrices for efficiency
        self.q_proj = nn.Linear(d_model, d_model, bias=False)
        self.k_proj = nn.Linear(d_model, d_model, bias=False)
        self.v_proj = nn.Linear(d_model, d_model, bias=False)
        self.out_proj = nn.Linear(d_model, d_model, bias=False)
        
        self.dropout = nn.Dropout(p=dropout)
        self.scale = 1.0 / math.sqrt(self.d_k)

    def forward(self, q, k, v, mask=None):
        batch_size, seq_len, _ = q.shape
        
        # 1. Linear projections & split into heads: [B, S, H, D_k] -> [B, H, S, D_k]
        Q = self.q_proj(q).view(batch_size, seq_len, self.n_heads, self.d_k).transpose(1, 2)
        K = self.k_proj(k).view(batch_size, -1, self.n_heads, self.d_k).transpose(1, 2)
        V = self.v_proj(v).view(batch_size, -1, self.n_heads, self.d_k).transpose(1, 2)
        
        # 2. Scaled Dot-Product Attention: [B, H, S, S]
        scores = torch.matmul(Q, K.transpose(-2, -1)) * self.scale
        
        if mask is not None:
            scores = scores.masked_fill(mask == 0, -1e9)
            
        attn_weights = torch.softmax(scores, dim=-1)
        attn_weights = self.dropout(attn_weights)
        
        # 3. Weighted values and head concatenation: [B, S, D_model]
        context = torch.matmul(attn_weights, V)
        context = context.transpose(1, 2).contiguous().view(batch_size, seq_len, self.d_model)
        
        return self.out_proj(context), attn_weights

# --- Sanity Verification Test ---
if __name__ == "__main__":
    mha = MultiHeadAttention(d_model=512, n_heads=8)
    dummy_x = torch.randn(4, 32, 512) # [Batch=4, SeqLen=32, D=512]
    out, weights = mha(dummy_x, dummy_x, dummy_x)
    print("✅ Output Tensor Shape:", out.shape) # [4, 32, 512]
    print("✅ Attention Matrix Shape:", weights.shape) # [4, 8, 32, 32]
\`\`\`

### 📊 Complexity Analysis
- **Time Complexity**: $\\mathcal{O}(N^2 \\cdot d_{model})$ where $N$ is sequence length.
- **Space Complexity**: $\\mathcal{O}(B \\cdot H \\cdot N^2)$ for storing attention score maps.`;
  }

  if (agentKey === "math") {
    return `### 📐 Step-by-Step Mathematical Solution

Let the given matrix be:
$$A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$$

#### Step 1: Characteristic Equation
The eigenvalues $\\lambda$ satisfy $\\det(A - \\lambda I) = 0$:
$$\\det\\begin{pmatrix} 3-\\lambda & 1 \\\\ 1 & 3-\\lambda \\end{pmatrix} = 0$$

$$(3-\\lambda)^2 - (1)(1) = 0$$
$$\\lambda^2 - 6\\lambda + 9 - 1 = 0$$
$$\\lambda^2 - 6\\lambda + 8 = 0$$

Factoring the quadratic polynomial:
$$(\\lambda - 4)(\\lambda - 2) = 0$$

$$\\mathbf{\\lambda_1 = 4}, \\quad \\mathbf{\\lambda_2 = 2}$$

#### Step 2: Finding Eigenvector for $\\lambda_1 = 4$
$$(A - 4I)v_1 = \\begin{pmatrix} -1 & 1 \\\\ 1 & -1 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix}$$
$$-x + y = 0 \\implies x = y$$
Normalized eigenvector:
$$\\mathbf{v_1 = \\frac{1}{\\sqrt{2}} \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}}$$

#### Step 3: Finding Eigenvector for $\\lambda_2 = 2$
$$(A - 2I)v_2 = \\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix}$$
$$x + y = 0 \\implies x = -y$$
Normalized eigenvector:
$$\\mathbf{v_2 = \\frac{1}{\\sqrt{2}} \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}}$$

✅ **Final Result**: The eigenvalues are **4 and 2**, with orthogonal eigenvectors $(1, 1)^T$ and $(1, -1)^T$.`;
  }

  // Default rich response
  return `### 🎓 Academic Breakdown: ${prompt.slice(0, 60)}...

#### 1. Core Summary & Intuition
The concept revolves around fundamental engineering and computer science principles applied in modern scalable distributed architectures and machine learning systems.

#### 2. Key Pillars & Mechanisms
- **Mathematical Grounding**: Rigorous algorithmic guarantees ensure bounded error and polynomial time convergence.
- **Architectural Flow**: Requests travel through decoupled layers with deterministic invariants.
- **State Management**: ACID transactions paired with eventual consistency models provide high availability.

#### 3. Real-World Industry Application
Top tech companies (Google, Meta, Amazon) apply this exact paradigm to handle hundreds of thousands of queries per second with sub-10ms latency.

#### 4. High-Yield Exam Tip
In university examinations, always draw the architectural block diagram and write the mathematical proof or Big-O table for maximum marks!`;
}
