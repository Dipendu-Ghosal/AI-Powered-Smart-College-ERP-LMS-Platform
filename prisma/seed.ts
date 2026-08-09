import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting realistic seed for Smart College ERP + LMS...");

  // Clean existing data (including NextAuth tables)
  await prisma.aIChatMessage.deleteMany();
  await prisma.aIChatSession.deleteMany();
  await prisma.complaintTicket.deleteMany();
  await prisma.clubMembership.deleteMany();
  await prisma.campusClub.deleteMany();
  await prisma.eventRegistration.deleteMany();
  await prisma.campusEvent.deleteMany();
  await prisma.hostelLeave.deleteMany();
  await prisma.hostelComplaint.deleteMany();
  await prisma.hostelRoom.deleteMany();
  await prisma.feePayment.deleteMany();
  await prisma.jobApplication.deleteMany();
  await prisma.jobPosting.deleteMany();
  await prisma.placementCompany.deleteMany();
  await prisma.bookIssue.deleteMany();
  await prisma.digitalBook.deleteMany();
  await prisma.subjectGrade.deleteMany();
  await prisma.semesterResult.deleteMany();
  await prisma.timetableSlot.deleteMany();
  await prisma.quizAttempt.deleteMany();
  await prisma.quizQuestion.deleteMany();
  await prisma.quiz.deleteMany();
  await prisma.assignmentSubmission.deleteMany();
  await prisma.assignment.deleteMany();
  await prisma.attendanceRecord.deleteMany();
  await prisma.lmsResource.deleteMany();
  await prisma.lmsTopic.deleteMany();
  await prisma.lmsUnit.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.course.deleteMany();
  await prisma.campusNotice.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.account.deleteMany();
  await prisma.session.deleteMany();
  await prisma.verificationToken.deleteMany();
  await prisma.user.deleteMany();
  await prisma.department.deleteMany();

  // Hash password for all demo users
  const passwordHash = await bcrypt.hash("demo123", 12);

  // 1. Departments
  const cseDept = await prisma.department.create({
    data: {
      code: "CSE",
      name: "Computer Science & Engineering",
      hodName: "Dr. Amitav Roy",
      description: "Department of Computer Science & Engineering, Center of Excellence in AI & Cloud Computing",
    },
  });

  const eceDept = await prisma.department.create({
    data: {
      code: "ECE",
      name: "Electronics & Communication Engineering",
      hodName: "Dr. Sunita Rao",
      description: "Department of Electronics & Communication, VLSI and Embedded Systems Lab",
    },
  });

  const aidsDept = await prisma.department.create({
    data: {
      code: "AI_DS",
      name: "Artificial Intelligence & Data Science",
      hodName: "Dr. Vikram Seth",
      description: "Specialized Department in Machine Learning, Deep Learning, and Big Data",
    },
  });

  // 2. Courses
  const btechCse = await prisma.course.create({
    data: {
      name: "Bachelor of Technology in Computer Science & Engineering",
      code: "BTECH-CSE",
      durationYears: 4,
      totalSemesters: 8,
      departmentId: cseDept.id,
    },
  });

  // 3. Demo Users (One for each of the 6 roles) - only create these in development when ENABLE_DEV_SEED is set to "true"
  if (process.env.ENABLE_DEV_SEED === "true") {
    console.log("Seeding demo users (dev-only)");
    const studentUser = await prisma.user.create({
      data: {
        email: "student@gmit.edu.in",
        name: "Aarav Sharma",
        role: "STUDENT",
        passwordHash,
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98765 43210",
        rollNumber: "GMIT/2023/CSE/042",
        departmentId: cseDept.id,
        semester: 7,
        batch: "2023-2027",
        cgpa: 8.92,
        credits: 116,
      },
    });

    const facultyUser = await prisma.user.create({
      data: {
        email: "faculty@gmit.edu.in",
        name: "Dr. Radhika Sen",
        role: "FACULTY",
        passwordHash,
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98765 11223",
        employeeId: "FAC-CSE-108",
        departmentId: cseDept.id,
      },
    });

    const hodUser = await prisma.user.create({
      data: {
        email: "hod@gmit.edu.in",
        name: "Dr. Amitav Roy",
        role: "HOD",
        passwordHash,
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98765 33445",
        employeeId: "HOD-CSE-001",
        departmentId: cseDept.id,
      },
    });

    const adminUser = await prisma.user.create({
      data: {
        email: "admin@gmit.edu.in",
        name: "Principal S. K. Mukherjee",
        role: "ADMIN",
        passwordHash,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98765 55667",
        employeeId: "ADM-MAIN-001",
      },
    });

    const placementUser = await prisma.user.create({
      data: {
        email: "placement@gmit.edu.in",
        name: "Prof. Priya Verma",
        role: "PLACEMENT_OFFICER",
        passwordHash,
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98765 77889",
        employeeId: "TPO-CELL-022",
      },
    });

    const librarianUser = await prisma.user.create({
      data: {
        email: "librarian@gmit.edu.in",
        name: "M. K. Nandi",
        role: "LIBRARIAN",
        passwordHash,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98765 99001",
        employeeId: "LIB-CENTRAL-007",
      },
    });
  } else {
    console.log("Skipping dev demo user seed. Set ENABLE_DEV_SEED=true to create demo users.");
  }

  // 4. Subjects
  const subAi = await prisma.subject.create({
    data: {
      code: "CS701",
      name: "Deep Learning & Neural Networks",
      credits: 4,
      semester: 7,
      departmentId: cseDept.id,
      courseId: btechCse.id,
      facultyName: "Dr. Radhika Sen",
    },
  });

  const subCloud = await prisma.subject.create({
    data: {
      code: "CS702",
      name: "Cloud Computing & Distributed Systems",
      credits: 4,
      semester: 7,
      departmentId: cseDept.id,
      courseId: btechCse.id,
      facultyName: "Prof. Rajesh Ghosh",
    },
  });

  const subCyber = await prisma.subject.create({
    data: {
      code: "CS703",
      name: "Cybersecurity & Cryptography",
      credits: 3,
      semester: 7,
      departmentId: cseDept.id,
      courseId: btechCse.id,
      facultyName: "Dr. Ananya Banerjee",
    },
  });

  const subCompiler = await prisma.subject.create({
    data: {
      code: "CS704",
      name: "Compiler Design & Optimization",
      credits: 4,
      semester: 7,
      departmentId: cseDept.id,
      courseId: btechCse.id,
      facultyName: "Dr. Amitav Roy",
    },
  });

  // 5. LMS Units and Topics for Deep Learning (CS701)
  const unit1 = await prisma.lmsUnit.create({
    data: {
      unitNumber: 1,
      title: "Foundations of Neural Networks",
      subjectId: subAi.id,
    },
  });

  const topic1 = await prisma.lmsTopic.create({
    data: {
      title: "Perceptron Model & Activation Functions (ReLU, Sigmoid, Softmax)",
      order: 1,
      unitId: unit1.id,
    },
  });

  const topic2 = await prisma.lmsTopic.create({
    data: {
      title: "Backpropagation Algorithm & Gradient Descent Optimizers (Adam, RMSProp)",
      order: 2,
      unitId: unit1.id,
    },
  });

  const unit2 = await prisma.lmsUnit.create({
    data: {
      unitNumber: 2,
      title: "Convolutional Neural Networks (CNN) & Vision",
      subjectId: subAi.id,
    },
  });

  const topic3 = await prisma.lmsTopic.create({
    data: {
      title: "Convolution Kernels, Pooling Layers & ResNet Architecture",
      order: 1,
      unitId: unit2.id,
    },
  });

  // LMS Resources
  await prisma.lmsResource.createMany({
    data: [
      {
        title: "Lecture 01 Notes: Biological vs Artificial Neurons",
        type: "NOTES",
        content: "# Foundations of Artificial Neural Networks\n\n### 1. Perceptron Architecture\nA perceptron takes input vector $x$, computes weighted sum $\sum w_i x_i + b$, and applies activation function $f(z)$.\n\n### 2. Common Activation Functions\n- **ReLU**: $f(x) = \max(0, x)$\n- **Sigmoid**: $\sigma(z) = \\frac{1}{1 + e^{-z}}$\n- **Softmax**: Multi-class probability distribution.",
        topicId: topic1.id,
        viewsCount: 142,
      },
      {
        title: "Video: Deriving Backpropagation step-by-step with Chain Rule",
        type: "VIDEO",
        url: "https://www.youtube.com/watch?v=Ilg3gGewQ5U",
        durationMin: 32,
        topicId: topic2.id,
        viewsCount: 289,
      },
      {
        title: "Practice Question Bank: 25 High-Yield Mid-Sem Questions",
        type: "PYQ",
        content: "1. Explain the vanishing gradient problem in Sigmoid activation and how ReLU mitigates it.\n2. Derive the weight update rule for a 2-layer MLP using MSE loss.\n3. Compare Momentum vs Adam optimizer convergence on non-convex surfaces.",
        topicId: topic2.id,
        viewsCount: 98,
      },
      {
        title: "Interactive AI Flashcards: Deep Learning Terms",
        type: "FLASHCARD",
        content: JSON.stringify([
          { front: "What is Backpropagation?", back: "The algorithm for computing gradients of loss function w.r.t weights using the chain rule of calculus." },
          { front: "Why use Leaky ReLU over standard ReLU?", back: "To prevent the 'Dying ReLU' problem where neurons get stuck outputting 0 for negative inputs." },
          { front: "What does Batch Normalization achieve?", back: "Reduces internal covariate shift, enables higher learning rates, and acts as mild regularizer." }
        ]),
        topicId: topic1.id,
        viewsCount: 215,
      },
      {
        title: "Mind Map: CNN Architecture & Hyperparameters",
        type: "MINDMAP",
        content: "Input Image -> [Conv2D (Filter 3x3) -> BatchNorm -> ReLU -> MaxPool2x2] x 3 -> Flatten -> Dense -> Softmax",
        topicId: topic3.id,
        viewsCount: 77,
      },
    ],
  });

  // 6. Timetable Slots
  const timetableData = [
    { dayOfWeek: "Monday", startTime: "09:30 AM", endTime: "10:30 AM", subjectId: subAi.id, classroom: "Smart Lab 401", facultyName: "Dr. Radhika Sen" },
    { dayOfWeek: "Monday", startTime: "10:45 AM", endTime: "11:45 AM", subjectId: subCloud.id, classroom: "Lecture Hall B2", facultyName: "Prof. Rajesh Ghosh" },
    { dayOfWeek: "Monday", startTime: "01:30 PM", endTime: "03:30 PM", subjectId: subAi.id, classroom: "AI Supercomputing Lab", facultyName: "Dr. Radhika Sen" },
    { dayOfWeek: "Tuesday", startTime: "09:30 AM", endTime: "10:30 AM", subjectId: subCyber.id, classroom: "Room 302", facultyName: "Dr. Ananya Banerjee" },
    { dayOfWeek: "Tuesday", startTime: "10:45 AM", endTime: "11:45 AM", subjectId: subCompiler.id, classroom: "Room 302", facultyName: "Dr. Amitav Roy" },
    { dayOfWeek: "Wednesday", startTime: "09:30 AM", endTime: "11:30 AM", subjectId: subCloud.id, classroom: "Cloud & DevOps Lab", facultyName: "Prof. Rajesh Ghosh" },
    { dayOfWeek: "Wednesday", startTime: "01:30 PM", endTime: "02:30 PM", subjectId: subAi.id, classroom: "Smart Lab 401", facultyName: "Dr. Radhika Sen" },
    { dayOfWeek: "Thursday", startTime: "10:45 AM", endTime: "11:45 AM", subjectId: subCyber.id, classroom: "Room 302", facultyName: "Dr. Ananya Banerjee" },
    { dayOfWeek: "Friday", startTime: "09:30 AM", endTime: "10:30 AM", subjectId: subCompiler.id, classroom: "Room 302", facultyName: "Dr. Amitav Roy" },
    { dayOfWeek: "Friday", startTime: "02:00 PM", endTime: "04:00 PM", subjectId: subAi.id, classroom: "Innovation Center", facultyName: "Dr. Radhika Sen" },
  ];

  for (const slot of timetableData) {
    await prisma.timetableSlot.create({ data: slot });
  }

  // 7. Attendance Records (High Attendance for Demo Student: 90%)
  const subjects = [subAi, subCloud, subCyber, subCompiler];
  const attendanceData = subjects.flatMap((sub) =>
    Array.from({ length: 20 }, (_, i) => ({
      studentId: studentUser.id,
      subjectId: sub.id,
      date: new Date(Date.now() - (20 - i) * 24 * 60 * 60 * 1000),
      status: (i === 3 || i === 11) ? "ABSENT" : "PRESENT", // 2 absents out of 20 = 90%
      markedBy: sub.facultyName,
    }))
  );
  await prisma.attendanceRecord.createMany({ data: attendanceData });

  // 8. Assignments
  const assignment1 = await prisma.assignment.create({
    data: {
      title: "Assignment 2: Implement Transformer Self-Attention from Scratch",
      description: "Code a Multi-Head Scaled Dot-Product Attention mechanism in PyTorch without using nn.MultiheadAttention. Include tensor dimension sanity checks and unit tests.",
      subjectId: subAi.id,
      createdById: facultyUser.id,
      dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
      totalMarks: 100,
      rubrics: JSON.stringify({
        tensor_math: "30 Marks: Correct scaling sqrt(d_k) and softmax",
        multihead_split: "30 Marks: Clean projection and reshape",
        unit_tests: "20 Marks: Passes random batch size tests",
        code_style: "20 Marks: PEP-8 docstrings & typing"
      }),
    },
  });

  const assignment2 = await prisma.assignment.create({
    data: {
      title: "Assignment 3: Kubernetes Microservice Cluster Deployment",
      description: "Deploy a 3-tier node app with Postgres using StatefulSets, ConfigMaps, and Ingress routing with TLS termination.",
      subjectId: subCloud.id,
      createdById: facultyUser.id,
      dueDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000),
      totalMarks: 100,
    },
  });

  // Student's completed submission for prior assignment
  await prisma.assignmentSubmission.create({
    data: {
      assignmentId: assignment1.id,
      studentId: studentUser.id,
      fileUrl: "https://storage.gmit.edu.in/assignments/aarav_transformer_submission.py",
      codeContent: "import torch\nimport torch.nn as nn\nimport math\n\nclass ScaledDotProductAttention(nn.Module):\n    def __init__(self, d_k):\n        super().__init__()\n        self.d_k = d_k\n\n    def forward(self, Q, K, V, mask=None):\n        scores = torch.matmul(Q, K.transpose(-2, -1)) / math.sqrt(self.d_k)\n        if mask is not None:\n            scores = scores.masked_fill(mask == 0, -1e9)\n        attn_weights = torch.softmax(scores, dim=-1)\n        return torch.matmul(attn_weights, V), attn_weights",
      status: "EVALUATED",
      marksObtained: 95.0,
      feedback: "Exceptional code quality! Vectorization and dimension handling are flawless.",
      aiPlagiarismScore: 1.8,
    },
  });

  // 9. Quizzes
  const quiz1 = await prisma.quiz.create({
    data: {
      title: "Mid-Term Adaptive Test: Deep Learning & Optimizers",
      description: "Timed 15-minute challenge covering gradient descent dynamics, activation functions, and regularization.",
      subjectId: subAi.id,
      createdById: facultyUser.id,
      durationMinutes: 15,
      totalMarks: 30,
      negativeMarking: 0.25,
      isLive: true,
    },
  });

  await prisma.quizQuestion.createMany({
    data: [
      {
        quizId: quiz1.id,
        questionText: "What is the primary advantage of the Adam optimizer over classic SGD with Momentum?",
        type: "MCQ",
        options: JSON.stringify([
          "It maintains adaptive learning rates for each parameter using 1st & 2nd moment estimates",
          "It completely avoids backpropagation",
          "It only computes gradients every 10 epochs",
          "It uses second derivatives (Hessian matrix) directly"
        ]),
        correctAnswer: "It maintains adaptive learning rates for each parameter using 1st & 2nd moment estimates",
        explanation: "Adam computes exponential moving averages of both the gradient ($m_t$) and the squared gradient ($v_t$), providing individual adaptive learning rates.",
        marks: 2.0,
      },
      {
        quizId: quiz1.id,
        questionText: "Which layer type is used in ResNet to solve the degradation / vanishing gradient problem in very deep networks?",
        type: "MCQ",
        options: JSON.stringify([
          "Skip / Residual Shortcut Connections ($F(x) + x$)",
          "Recurrent Feedback Loops",
          "Max Pooling with stride 4",
          "Dropout with probability 0.9"
        ]),
        correctAnswer: "Skip / Residual Shortcut Connections ($F(x) + x$)",
        explanation: "Residual connections allow gradient signals to flow directly through the skip pathway back to early layers without attenuation.",
        marks: 2.0,
      },
      {
        quizId: quiz1.id,
        questionText: "If input dimensions are 32x32x3 and we apply 10 filters of size 5x5 with padding=0 and stride=1, what is the output shape?",
        type: "MCQ",
        options: JSON.stringify([
          "28x28x10",
          "32x32x10",
          "27x27x10",
          "30x30x3"
        ]),
        correctAnswer: "28x28x10",
        explanation: "Formula: $\\frac{W - F + 2P}{S} + 1 = \\frac{32 - 5 + 0}{1} + 1 = 28$. Depth matches number of filters (10).",
        marks: 2.0,
      },
    ],
  });

  // 10. Semester Results
  const sem6Result = await prisma.semesterResult.create({
    data: {
      studentId: studentUser.id,
      semester: 6,
      sgpa: 9.14,
      cgpa: 8.92,
      totalCredits: 24,
      status: "PASSED_WITH_DISTINCTION",
    },
  });

  await prisma.subjectGrade.createMany({
    data: [
      { semesterResultId: sem6Result.id, subjectId: subAi.id, internalMarks: 29.0, endSemMarks: 67.0, totalMarks: 96.0, grade: "O (Outstanding)", gradePoint: 10.0 },
      { semesterResultId: sem6Result.id, subjectId: subCloud.id, internalMarks: 27.0, endSemMarks: 63.0, totalMarks: 90.0, grade: "A+", gradePoint: 9.0 },
      { semesterResultId: sem6Result.id, subjectId: subCyber.id, internalMarks: 28.0, endSemMarks: 60.0, totalMarks: 88.0, grade: "A+", gradePoint: 9.0 },
      { semesterResultId: sem6Result.id, subjectId: subCompiler.id, internalMarks: 26.0, endSemMarks: 59.0, totalMarks: 85.0, grade: "A", gradePoint: 8.5 },
    ],
  });

  // 11. Digital Library Books
  const book1 = await prisma.digitalBook.create({
    data: {
      isbn: "978-0262035613",
      title: "Deep Learning (Adaptive Computation and Machine Learning)",
      author: "Ian Goodfellow, Yoshua Bengio, Aaron Courville",
      category: "Artificial Intelligence",
      coverImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&auto=format&fit=crop&q=80",
      copiesTotal: 15,
      copiesAvailable: 11,
      locationRack: "AI-Shelf-04",
      qrCode: "BOOK-DL-GOODFELLOW-0262035613",
    },
  });

  const book2 = await prisma.digitalBook.create({
    data: {
      isbn: "978-0131103627",
      title: "The C Programming Language (2nd Edition)",
      author: "Brian W. Kernighan, Dennis M. Ritchie",
      category: "Computer Science",
      coverImage: "https://images.unsplash.com/photo-1532012164546-f432f2e3777a?w=300&auto=format&fit=crop&q=80",
      copiesTotal: 25,
      copiesAvailable: 18,
      locationRack: "CS-Classic-01",
      qrCode: "BOOK-C-K&R-0131103627",
    },
  });

  const book3 = await prisma.digitalBook.create({
    data: {
      isbn: "978-0132350884",
      title: "Clean Code: A Handbook of Agile Software Craftsmanship",
      author: "Robert C. Martin (Uncle Bob)",
      category: "Software Engineering",
      coverImage: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&auto=format&fit=crop&q=80",
      copiesTotal: 12,
      copiesAvailable: 7,
      locationRack: "SWE-Shelf-02",
      qrCode: "BOOK-CLEANCODE-0132350884",
    },
  });

  // Student active book issue
  await prisma.bookIssue.create({
    data: {
      bookId: book1.id,
      studentId: studentUser.id,
      issuedDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
      dueDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000),
      fineAmount: 0.0,
      status: "ISSUED",
    },
  });

  // 12. Placement Companies & Job Postings
  const googleComp = await prisma.placementCompany.create({
    data: {
      name: "Google India",
      logo: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=100&auto=format&fit=crop&q=80",
      website: "https://careers.google.com",
      tier: "Super Dream",
    },
  });

  const msftComp = await prisma.placementCompany.create({
    data: {
      name: "Microsoft",
      logo: "https://images.unsplash.com/photo-1642132652075-2bfa322cc9d7?w=100&auto=format&fit=crop&q=80",
      website: "https://careers.microsoft.com",
      tier: "Super Dream",
    },
  });

  const credComp = await prisma.placementCompany.create({
    data: {
      name: "CRED",
      logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80",
      website: "https://cred.club",
      tier: "Dream",
    },
  });

  const job1 = await prisma.jobPosting.create({
    data: {
      companyId: googleComp.id,
      roleTitle: "Software Development Engineer - Cloud & AI (Campus 2027)",
      packageLPA: 38.5,
      minCgpa: 8.5,
      eligibleDepts: JSON.stringify(["CSE", "AI_DS", "IT"]),
      deadline: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      location: "Bengaluru / Hyderabad (Hybrid)",
      description: "Develop high-scale distributed backend services, Gemini model integrations, and high-throughput data pipelines.",
    },
  });

  const job2 = await prisma.jobPosting.create({
    data: {
      companyId: msftComp.id,
      roleTitle: "Azure Core Platform Engineer",
      packageLPA: 32.0,
      minCgpa: 8.0,
      eligibleDepts: JSON.stringify(["CSE", "ECE", "IT"]),
      deadline: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000),
      location: "Bengaluru, India",
      description: "Build virtualization, SDN, and storage infrastructure for Microsoft Azure global data centers.",
    },
  });

  await prisma.jobApplication.create({
    data: {
      jobPostingId: job1.id,
      studentId: studentUser.id,
      aiResumeScore: 94.5,
      status: "INTERVIEW_ROUND_1",
    },
  });

  // 13. Fee Records
  await prisma.feePayment.createMany({
    data: [
      {
        studentId: studentUser.id,
        semester: 7,
        feeType: "Semester Tuition & Lab Fee",
        amount: 62500,
        dueDate: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000),
        status: "PENDING",
      },
      {
        studentId: studentUser.id,
        semester: 6,
        feeType: "Semester Tuition & Lab Fee",
        amount: 62500,
        dueDate: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000),
        paidDate: new Date(Date.now() - 175 * 24 * 60 * 60 * 1000),
        receiptNumber: "GMIT-REC-2025-0984",
        paymentMode: "UPI / NetBanking",
        status: "PAID",
      },
    ],
  });

  // 14. Campus Events & Hackathons
  const event1 = await prisma.campusEvent.create({
    data: {
      title: "HACK-GMIT 2026: 36-Hour National AI Hackathon",
      category: "Hackathon",
      bannerImage: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&auto=format&fit=crop&q=80",
      eventDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      venue: "Main University Auditorium & Innovation Hub",
      organizer: "Google Developer Groups GMIT",
      description: "India's premier student AI hackathon with 5 Lakh INR prize pool. Tracks include Healthcare AI, Smart Campus, FinTech, and Green Tech.",
    },
  });

  await prisma.eventRegistration.create({
    data: {
      eventId: event1.id,
      studentId: studentUser.id,
      ticketId: "TICKET-HACKGMIT-2026-088",
    },
  });

  // 15. Campus Clubs
  const gdgClub = await prisma.campusClub.create({
    data: {
      name: "Google Developer Student Club (GDG on Campus)",
      category: "Technical & AI",
      leadName: "Aarav Sharma",
      membersCount: 210,
      description: "Community of student developers exploring Web, Cloud, Android, and AI through hackathons and open-source sprints.",
    },
  });

  await prisma.clubMembership.create({
    data: {
      clubId: gdgClub.id,
      studentId: studentUser.id,
      role: "LEAD",
    },
  });

  // 16. Campus Notices & Broadcasts
  await prisma.campusNotice.createMany({
    data: [
      {
        title: "Registration Open for Semester 7 End-Term Examination 2026",
        content: "All 4th-year B.Tech students must verify their examination roll sheets and internal marks on the portal before Friday 5:00 PM.",
        category: "EXAM",
        priority: "HIGH",
        targetRole: "ALL",
      },
      {
        title: "Google & Microsoft Campus Placement Drive Schedule Released",
        content: "Eligible students with CGPA >= 8.0 must upload their updated AI-verified resumes to the Placement Portal by 10th of this month.",
        category: "PLACEMENT",
        priority: "HIGH",
        targetRole: "STUDENT",
      },
      {
        title: "Campus AI Research Grant 2026 Applications Invited",
        content: "Undergraduate student-faculty joint research proposals in Generative AI, Robotics, and Quantum Computing are eligible for up to ₹2,00,000 grant.",
        category: "GENERAL",
        priority: "NORMAL",
        targetRole: "ALL",
      },
    ],
  });

  // 17. Live Notifications for Demo Student
  await prisma.notification.createMany({
    data: [
      {
        userId: studentUser.id,
        title: "Assignment 2 Evaluated",
        message: "Dr. Radhika Sen gave you 95/100 for Transformer Self-Attention.",
        type: "SUCCESS",
        link: "/student/assignments",
      },
      {
        userId: studentUser.id,
        title: "Interview Shortlist: Google India",
        message: "Congratulations! You have been shortlisted for SDE-1 Technical Round 1 on Thursday.",
        type: "PLACEMENT",
        link: "/student/placement",
      },
      {
        userId: studentUser.id,
        title: "Library Due Reminder",
        message: "'Deep Learning' by Ian Goodfellow is due in 8 days.",
        type: "INFO",
        link: "/student/library",
      },
    ],
  });

  console.log("✅ Seed completed successfully with all 6 roles and realistic data!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
