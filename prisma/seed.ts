import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding Learnova database...');

  // Clear existing data
  await prisma.aIMessage.deleteMany();
  await prisma.aIConversation.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.recommendation.deleteMany();
  await prisma.studentAchievement.deleteMany();
  await prisma.achievement.deleteMany();
  await prisma.learningStreak.deleteMany();
  await prisma.studentProgress.deleteMany();
  await prisma.quizAttempt.deleteMany();
  await prisma.question.deleteMany();
  await prisma.quiz.deleteMany();
  await prisma.resource.deleteMany();
  await prisma.learningFeedback.deleteMany();
  await prisma.sessionProgress.deleteMany();
  await prisma.sessionAttendance.deleteMany();
  await prisma.learningSession.deleteMany();
  await prisma.enrollment.deleteMany();
  await prisma.concept.deleteMany();
  await prisma.topic.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.studentProfile.deleteMany();
  await prisma.teacherProfile.deleteMany();
  await prisma.department.deleteMany();
  await prisma.college.deleteMany();
  await prisma.user.deleteMany();

  console.log('  ✓ Cleared existing data');

  // ─── PASSWORD HASH ───────────────────────────────────────
  const studentHash = await bcrypt.hash('student123', 10);
  const teacherHash = await bcrypt.hash('teacher123', 10);
  const adminHash = await bcrypt.hash('admin123', 10);

  // ─── ADMIN USER ──────────────────────────────────────────
  const admin = await prisma.user.create({
    data: {
      email: 'admin@learnova.com',
      passwordHash: adminHash,
      name: 'Admin User',
      role: 'ADMIN',
      avatar: null,
    },
  });
  console.log('  ✓ Created admin user');

  // ─── COLLEGE & DEPARTMENTS ───────────────────────────────
  const college = await prisma.college.create({
    data: {
      name: 'Rajiv Gandhi Institute of Technology',
      location: 'Bangalore, Karnataka',
    },
  });

  const csDept = await prisma.department.create({
    data: {
      name: 'Computer Science & Engineering',
      collegeId: college.id,
    },
  });

  const itDept = await prisma.department.create({
    data: {
      name: 'Information Technology',
      collegeId: college.id,
    },
  });
  console.log('  ✓ Created college & departments');

  // ─── TEACHERS ────────────────────────────────────────────
  const teacherUser1 = await prisma.user.create({
    data: {
      email: 'prof.sharma@learnova.com',
      passwordHash: teacherHash,
      name: 'Prof. Anita Sharma',
      role: 'TEACHER',
      avatar: null,
    },
  });

  const teacherProfile1 = await prisma.teacherProfile.create({
    data: {
      userId: teacherUser1.id,
      departmentId: csDept.id,
      specialization: 'Database Systems & Data Engineering',
      bio: 'Professor with 15+ years of experience in database systems and data management.',
    },
  });

  const teacherUser2 = await prisma.user.create({
    data: {
      email: 'prof.kumar@learnova.com',
      passwordHash: teacherHash,
      name: 'Prof. Rajesh Kumar',
      role: 'TEACHER',
      avatar: null,
    },
  });

  const teacherProfile2 = await prisma.teacherProfile.create({
    data: {
      userId: teacherUser2.id,
      departmentId: csDept.id,
      specialization: 'Operating Systems & Computer Networks',
      bio: 'Researcher and professor specializing in systems programming and networking.',
    },
  });
  console.log('  ✓ Created teachers');

  // ─── STUDENTS ────────────────────────────────────────────
  const studentUsers = [];
  const studentProfiles = [];

  const studentsData = [
    { email: 'rahul@learnova.com', name: 'Rahul Mehta', year: 3, semester: 5, xp: 1250, level: 3, hours: 42.5, onboarded: true },
    { email: 'priya@learnova.com', name: 'Priya Patel', year: 3, semester: 5, xp: 890, level: 2, hours: 28.0, onboarded: true },
    { email: 'arjun@learnova.com', name: 'Arjun Singh', year: 3, semester: 5, xp: 2100, level: 5, hours: 68.0, onboarded: true },
    { email: 'sneha@learnova.com', name: 'Sneha Reddy', year: 2, semester: 3, xp: 450, level: 1, hours: 15.0, onboarded: true },
    { email: 'vikram@learnova.com', name: 'Vikram Das', year: 3, semester: 5, xp: 175, level: 1, hours: 5.0, onboarded: true },
  ];

  for (const s of studentsData) {
    const user = await prisma.user.create({
      data: {
        email: s.email,
        passwordHash: studentHash,
        name: s.name,
        role: 'STUDENT',
      },
    });
    const profile = await prisma.studentProfile.create({
      data: {
        userId: user.id,
        collegeId: college.id,
        year: s.year,
        semester: s.semester,
        xp: s.xp,
        level: s.level,
        totalStudyHours: s.hours,
        onboardingComplete: s.onboarded,
      },
    });
    studentUsers.push(user);
    studentProfiles.push(profile);
  }
  console.log('  ✓ Created 5 students');

  // ─── SUBJECTS ────────────────────────────────────────────
  const subjectsData = [
    { name: 'Database Management Systems', code: 'CS301', desc: 'Study of database design, SQL, normalization, transactions, and modern database technologies.', semester: 5, credits: 4, color: '#2563EB', teacherIdx: 0 },
    { name: 'Operating Systems', code: 'CS302', desc: 'Process management, memory management, file systems, I/O, and concurrency control.', semester: 5, credits: 4, color: '#7C3AED', teacherIdx: 1 },
    { name: 'Data Structures & Algorithms', code: 'CS303', desc: 'Arrays, linked lists, trees, graphs, sorting, searching, and algorithm design.', semester: 5, credits: 4, color: '#10B981', teacherIdx: 0 },
    { name: 'Computer Networks', code: 'CS304', desc: 'Network models, protocols, routing, TCP/IP, security, and modern networking concepts.', semester: 5, credits: 3, color: '#F59E0B', teacherIdx: 1 },
    { name: 'Software Engineering', code: 'CS305', desc: 'Software development lifecycle, agile methodologies, testing, project management.', semester: 5, credits: 3, color: '#EF4444', teacherIdx: 0 },
    { name: 'Artificial Intelligence', code: 'CS306', desc: 'Search algorithms, knowledge representation, machine learning, neural networks.', semester: 5, credits: 3, color: '#EC4899', teacherIdx: 1 },
  ];

  const subjects = [];
  const teachers = [teacherProfile1, teacherProfile2];

  for (const s of subjectsData) {
    const subject = await prisma.subject.create({
      data: {
        name: s.name,
        code: s.code,
        description: s.desc,
        semester: s.semester,
        credits: s.credits,
        color: s.color,
        teacherId: teachers[s.teacherIdx].id,
        departmentId: csDept.id,
      },
    });
    subjects.push(subject);
  }
  console.log('  ✓ Created 6 subjects');

  // ─── TOPICS & CONCEPTS ──────────────────────────────────
  const topicsMap: Record<string, { topic: any; concepts: any[] }[]> = {};

  // DBMS Topics
  const dbmsTopics = [
    {
      name: 'Introduction to DBMS', order: 1,
      concepts: [
        { name: 'What is a Database?', content: 'A database is an organized collection of structured information or data, typically stored electronically in a computer system.', order: 1 },
        { name: 'DBMS vs File System', content: 'A DBMS provides data abstraction, integrity constraints, concurrent access, and backup/recovery — features lacking in traditional file systems.', order: 2 },
        { name: 'Data Models', content: 'Data models define how data is connected, stored, and processed. Common models include relational, hierarchical, network, and object-oriented.', order: 3 },
        { name: 'Database Architecture', content: 'The three-schema architecture divides a database system into external, conceptual, and internal schemas.', order: 4 },
      ],
    },
    {
      name: 'Relational Model', order: 2,
      concepts: [
        { name: 'Relations and Tuples', content: 'A relation is a table with rows (tuples) and columns (attributes). Each tuple represents a unique entity.', order: 1 },
        { name: 'Keys in DBMS', content: 'Primary keys, candidate keys, super keys, foreign keys, and composite keys are essential for maintaining data integrity.', order: 2 },
        { name: 'Relational Algebra', content: 'Relational algebra provides a set of operations: select, project, union, set difference, cartesian product, and join.', order: 3 },
      ],
    },
    {
      name: 'SQL Fundamentals', order: 3,
      concepts: [
        { name: 'DDL Commands', content: 'Data Definition Language includes CREATE, ALTER, DROP, and TRUNCATE commands for defining database schema.', order: 1 },
        { name: 'DML Commands', content: 'Data Manipulation Language includes INSERT, UPDATE, DELETE, and SELECT for manipulating data.', order: 2 },
        { name: 'Joins in SQL', content: 'SQL joins combine rows from two or more tables: INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL OUTER JOIN, CROSS JOIN.', order: 3 },
        { name: 'Subqueries', content: 'A subquery is a query nested inside another query, used in WHERE, FROM, or SELECT clauses.', order: 4 },
        { name: 'Aggregate Functions', content: 'COUNT, SUM, AVG, MIN, MAX are aggregate functions used with GROUP BY for data analysis.', order: 5 },
      ],
    },
    {
      name: 'Normalization', order: 4,
      concepts: [
        { name: 'First Normal Form (1NF)', content: 'A table is in 1NF if all columns contain atomic values and each column has a unique name.', order: 1 },
        { name: 'Second Normal Form (2NF)', content: '2NF removes partial dependencies. Every non-key attribute must be fully functionally dependent on the primary key.', order: 2 },
        { name: 'Third Normal Form (3NF)', content: '3NF removes transitive dependencies. Non-key attributes should depend only on the primary key.', order: 3 },
        { name: 'BCNF', content: 'Boyce-Codd Normal Form is a stronger version of 3NF where every determinant must be a candidate key.', order: 4 },
      ],
    },
    {
      name: 'Transaction Management', order: 5,
      concepts: [
        { name: 'ACID Properties', content: 'Atomicity, Consistency, Isolation, and Durability ensure reliable transaction processing.', order: 1 },
        { name: 'Concurrency Control', content: 'Lock-based, timestamp-based, and validation-based protocols prevent issues in concurrent transactions.', order: 2 },
        { name: 'Deadlock Handling', content: 'Deadlocks occur when transactions wait for each other. Prevention, detection, and recovery strategies are used.', order: 3 },
      ],
    },
  ];

  topicsMap[subjects[0].id] = [];
  for (const t of dbmsTopics) {
    const topic = await prisma.topic.create({
      data: { name: t.name, order: t.order, subjectId: subjects[0].id, description: `Covers ${t.concepts.length} key concepts in ${t.name}.` },
    });
    const conceptRecords = [];
    for (const c of t.concepts) {
      const concept = await prisma.concept.create({
        data: { name: c.name, content: c.content, order: c.order, topicId: topic.id, description: c.content.substring(0, 100) + '...' },
      });
      conceptRecords.push(concept);
    }
    topicsMap[subjects[0].id].push({ topic, concepts: conceptRecords });
  }

  // OS Topics
  const osTopics = [
    {
      name: 'Introduction to Operating Systems', order: 1,
      concepts: [
        { name: 'What is an OS?', content: 'An operating system manages hardware resources and provides services for application software.', order: 1 },
        { name: 'Types of Operating Systems', content: 'Batch, time-sharing, distributed, real-time, and network operating systems serve different purposes.', order: 2 },
        { name: 'System Calls', content: 'System calls provide an interface between user programs and the operating system kernel.', order: 3 },
      ],
    },
    {
      name: 'Process Management', order: 2,
      concepts: [
        { name: 'Process vs Thread', content: 'A process is an independent program in execution. Threads are lightweight sub-processes sharing the same address space.', order: 1 },
        { name: 'Process Scheduling', content: 'FCFS, SJF, Round Robin, and Priority scheduling algorithms determine process execution order.', order: 2 },
        { name: 'Inter-Process Communication', content: 'Processes communicate through shared memory, message passing, pipes, and sockets.', order: 3 },
        { name: 'Process Synchronization', content: 'Semaphores, mutexes, and monitors prevent race conditions in concurrent processes.', order: 4 },
      ],
    },
    {
      name: 'Memory Management', order: 3,
      concepts: [
        { name: 'Paging', content: 'Paging divides physical memory into fixed-size frames and logical memory into same-size pages.', order: 1 },
        { name: 'Segmentation', content: 'Segmentation divides memory into variable-size segments based on the logical structure of a program.', order: 2 },
        { name: 'Virtual Memory', content: 'Virtual memory allows execution of processes not completely in memory, using demand paging and page replacement.', order: 3 },
        { name: 'Page Replacement Algorithms', content: 'FIFO, LRU, and Optimal algorithms decide which page to replace when a page fault occurs.', order: 4 },
      ],
    },
    {
      name: 'File Systems', order: 4,
      concepts: [
        { name: 'File Organization', content: 'Sequential, indexed, and hashed file organizations determine how records are stored on disk.', order: 1 },
        { name: 'Directory Structure', content: 'Single-level, two-level, tree, and acyclic graph structures organize files in an OS.', order: 2 },
        { name: 'Disk Scheduling', content: 'FCFS, SSTF, SCAN, C-SCAN, LOOK, and C-LOOK algorithms optimize disk access.', order: 3 },
      ],
    },
  ];

  topicsMap[subjects[1].id] = [];
  for (const t of osTopics) {
    const topic = await prisma.topic.create({
      data: { name: t.name, order: t.order, subjectId: subjects[1].id, description: `Covers ${t.concepts.length} key concepts in ${t.name}.` },
    });
    const conceptRecords = [];
    for (const c of t.concepts) {
      const concept = await prisma.concept.create({
        data: { name: c.name, content: c.content, order: c.order, topicId: topic.id, description: c.content.substring(0, 100) + '...' },
      });
      conceptRecords.push(concept);
    }
    topicsMap[subjects[1].id].push({ topic, concepts: conceptRecords });
  }

  // DSA Topics
  const dsaTopics = [
    {
      name: 'Arrays & Strings', order: 1,
      concepts: [
        { name: 'Array Operations', content: 'Insertion, deletion, traversal, searching, and sorting are fundamental array operations.', order: 1 },
        { name: 'Two Pointer Technique', content: 'Using two pointers to solve problems efficiently by reducing nested loops.', order: 2 },
        { name: 'String Manipulation', content: 'Pattern matching, string reversal, palindrome checking, and substring operations.', order: 3 },
      ],
    },
    {
      name: 'Linked Lists', order: 2,
      concepts: [
        { name: 'Singly Linked List', content: 'A linear data structure where each element points to the next, allowing dynamic memory allocation.', order: 1 },
        { name: 'Doubly Linked List', content: 'Each node has pointers to both next and previous nodes, enabling bidirectional traversal.', order: 2 },
        { name: 'Circular Linked List', content: 'The last node points back to the first, useful for round-robin scheduling and circular buffers.', order: 3 },
      ],
    },
    {
      name: 'Trees & Graphs', order: 3,
      concepts: [
        { name: 'Binary Search Tree', content: 'A binary tree where left children are smaller and right children are larger than the parent.', order: 1 },
        { name: 'Tree Traversals', content: 'Inorder, preorder, postorder (DFS), and level-order (BFS) traversal methods.', order: 2 },
        { name: 'Graph Representations', content: 'Adjacency matrix and adjacency list are two primary ways to represent graphs in memory.', order: 3 },
        { name: 'BFS and DFS', content: 'Breadth-First Search uses a queue; Depth-First Search uses a stack or recursion.', order: 4 },
      ],
    },
    {
      name: 'Sorting & Searching', order: 4,
      concepts: [
        { name: 'Comparison-Based Sorting', content: 'Bubble sort, selection sort, insertion sort, merge sort, quicksort, and heapsort.', order: 1 },
        { name: 'Binary Search', content: 'An efficient O(log n) algorithm for searching in sorted arrays by halving the search space.', order: 2 },
        { name: 'Hashing', content: 'Hash tables provide O(1) average-time lookups using hash functions and collision resolution.', order: 3 },
      ],
    },
  ];

  topicsMap[subjects[2].id] = [];
  for (const t of dsaTopics) {
    const topic = await prisma.topic.create({
      data: { name: t.name, order: t.order, subjectId: subjects[2].id, description: `Covers ${t.concepts.length} key concepts in ${t.name}.` },
    });
    const conceptRecords = [];
    for (const c of t.concepts) {
      const concept = await prisma.concept.create({
        data: { name: c.name, content: c.content, order: c.order, topicId: topic.id, description: c.content.substring(0, 100) + '...' },
      });
      conceptRecords.push(concept);
    }
    topicsMap[subjects[2].id].push({ topic, concepts: conceptRecords });
  }

  // CN Topics (shorter)
  const cnTopics = [
    {
      name: 'Network Models', order: 1,
      concepts: [
        { name: 'OSI Model', content: 'The 7-layer model: Physical, Data Link, Network, Transport, Session, Presentation, Application.', order: 1 },
        { name: 'TCP/IP Model', content: 'A 4-layer model: Network Access, Internet, Transport, Application — the foundation of the internet.', order: 2 },
      ],
    },
    {
      name: 'Transport Layer', order: 2,
      concepts: [
        { name: 'TCP vs UDP', content: 'TCP provides reliable, ordered delivery; UDP provides fast, connectionless communication.', order: 1 },
        { name: 'Flow Control', content: 'Sliding window protocol manages data flow to prevent receiver buffer overflow.', order: 2 },
      ],
    },
    {
      name: 'Network Layer', order: 3,
      concepts: [
        { name: 'IP Addressing', content: 'IPv4 uses 32-bit addresses; IPv6 uses 128-bit addresses with subnetting for efficient routing.', order: 1 },
        { name: 'Routing Algorithms', content: 'Distance vector (RIP) and link state (OSPF) algorithms determine optimal paths.', order: 2 },
      ],
    },
  ];

  topicsMap[subjects[3].id] = [];
  for (const t of cnTopics) {
    const topic = await prisma.topic.create({
      data: { name: t.name, order: t.order, subjectId: subjects[3].id, description: `Covers key concepts in ${t.name}.` },
    });
    const conceptRecords = [];
    for (const c of t.concepts) {
      const concept = await prisma.concept.create({
        data: { name: c.name, content: c.content, order: c.order, topicId: topic.id, description: c.content.substring(0, 100) + '...' },
      });
      conceptRecords.push(concept);
    }
    topicsMap[subjects[3].id].push({ topic, concepts: conceptRecords });
  }

  // SE Topics (shorter)
  topicsMap[subjects[4].id] = [];
  const seTopics = [
    { name: 'Software Development Lifecycle', order: 1, concepts: [
      { name: 'Waterfall Model', content: 'A sequential approach where each phase must be completed before moving to the next.', order: 1 },
      { name: 'Agile Methodology', content: 'Iterative development with continuous feedback, flexibility, and collaboration.', order: 2 },
    ]},
    { name: 'Software Testing', order: 2, concepts: [
      { name: 'Unit Testing', content: 'Testing individual components or functions in isolation to verify correctness.', order: 1 },
      { name: 'Integration Testing', content: 'Testing combined components to verify they work together as expected.', order: 2 },
    ]},
  ];
  for (const t of seTopics) {
    const topic = await prisma.topic.create({
      data: { name: t.name, order: t.order, subjectId: subjects[4].id, description: `Covers key concepts in ${t.name}.` },
    });
    const crs = [];
    for (const c of t.concepts) {
      const concept = await prisma.concept.create({
        data: { name: c.name, content: c.content, order: c.order, topicId: topic.id, description: c.content.substring(0, 100) + '...' },
      });
      crs.push(concept);
    }
    topicsMap[subjects[4].id].push({ topic, concepts: crs });
  }

  // AI/ML Topics (shorter)
  topicsMap[subjects[5].id] = [];
  const aiTopics = [
    { name: 'Introduction to AI', order: 1, concepts: [
      { name: 'What is Artificial Intelligence?', content: 'AI is the simulation of human intelligence by machines, including learning, reasoning, and self-correction.', order: 1 },
      { name: 'Types of AI', content: 'Narrow AI (weak), General AI (strong), and Superintelligent AI represent different capability levels.', order: 2 },
    ]},
    { name: 'Machine Learning Basics', order: 2, concepts: [
      { name: 'Supervised Learning', content: 'Learning from labeled data to predict outputs for new, unseen inputs.', order: 1 },
      { name: 'Unsupervised Learning', content: 'Finding patterns in unlabeled data through clustering and dimensionality reduction.', order: 2 },
    ]},
  ];
  for (const t of aiTopics) {
    const topic = await prisma.topic.create({
      data: { name: t.name, order: t.order, subjectId: subjects[5].id, description: `Covers key concepts in ${t.name}.` },
    });
    const crs = [];
    for (const c of t.concepts) {
      const concept = await prisma.concept.create({
        data: { name: c.name, content: c.content, order: c.order, topicId: topic.id, description: c.content.substring(0, 100) + '...' },
      });
      crs.push(concept);
    }
    topicsMap[subjects[5].id].push({ topic, concepts: crs });
  }

  console.log('  ✓ Created topics & concepts for all 6 subjects');

  // ─── LEARNING SESSIONS ──────────────────────────────────
  const now = new Date();
  const sessionsCreated = [];

  // Past sessions (COMPLETED)
  for (let i = 0; i < 3; i++) {
    const subjectTopics = topicsMap[subjects[i].id];
    for (let j = 0; j < Math.min(2, subjectTopics.length); j++) {
      const pastDate = new Date(now);
      pastDate.setDate(pastDate.getDate() - (10 - i * 3 - j));
      pastDate.setHours(10 + j * 2, 0, 0, 0);

      const session = await prisma.learningSession.create({
        data: {
          title: `${subjectTopics[j].topic.name} — Lecture ${j + 1}`,
          description: `Comprehensive session covering ${subjectTopics[j].topic.name} concepts.`,
          topicId: subjectTopics[j].topic.id,
          scheduledAt: pastDate,
          duration: 60,
          type: j === 0 ? 'LECTURE' : 'TUTORIAL',
          status: 'COMPLETED',
        },
      });
      sessionsCreated.push(session);
    }
  }

  // Upcoming sessions
  for (let i = 0; i < 4; i++) {
    const subjectIdx = i % subjects.length;
    const subjectTopics = topicsMap[subjects[subjectIdx].id];
    if (!subjectTopics || subjectTopics.length === 0) continue;
    const topicIdx = Math.min(subjectTopics.length - 1, Math.floor(i / subjects.length) + 1);

    const futureDate = new Date(now);
    futureDate.setDate(futureDate.getDate() + 1 + i);
    futureDate.setHours(9 + i * 2, 0, 0, 0);

    const session = await prisma.learningSession.create({
      data: {
        title: `${subjectTopics[topicIdx].topic.name} — Session`,
        description: `Upcoming session on ${subjectTopics[topicIdx].topic.name}.`,
        topicId: subjectTopics[topicIdx].topic.id,
        scheduledAt: futureDate,
        duration: 60,
        type: 'LECTURE',
        status: 'UPCOMING',
      },
    });
    sessionsCreated.push(session);
  }

  // One LIVE session
  const liveSession = await prisma.learningSession.create({
    data: {
      title: `${topicsMap[subjects[0].id][2].topic.name} — Live Session`,
      description: 'Join this live session to learn SQL fundamentals.',
      topicId: topicsMap[subjects[0].id][2].topic.id,
      scheduledAt: now,
      duration: 90,
      type: 'LECTURE',
      status: 'LIVE',
      meetingUrl: 'https://meet.learnova.com/sql-fundamentals',
    },
  });
  sessionsCreated.push(liveSession);

  console.log(`  ✓ Created ${sessionsCreated.length} sessions`);

  // ─── ENROLLMENTS ────────────────────────────────────────
  // Rahul: enrolled in DBMS, OS, DSA
  // Priya: enrolled in DBMS, CN
  // Arjun: enrolled in all 6
  // Sneha: enrolled in DBMS, DSA
  // Vikram: enrolled in DBMS

  const enrollmentPlan: [number, number[]][] = [
    [0, [0, 1, 2]],
    [1, [0, 3]],
    [2, [0, 1, 2, 3, 4, 5]],
    [3, [0, 2]],
    [4, [0]],
  ];

  for (const [studentIdx, subjectIdxes] of enrollmentPlan) {
    for (const si of subjectIdxes) {
      await prisma.enrollment.create({
        data: {
          studentId: studentProfiles[studentIdx].id,
          subjectId: subjects[si].id,
          status: 'ACTIVE',
        },
      });
    }
  }
  console.log('  ✓ Created enrollments');

  // ─── RESOURCES ──────────────────────────────────────────
  const resourceData = [
    { title: 'Introduction to DBMS — Notes', type: 'NOTE', content: 'Complete notes covering database fundamentals, data models, and DBMS architecture.', subjectIdx: 0, topicKey: 0 },
    { title: 'SQL Cheat Sheet', type: 'PDF', url: '/resources/sql-cheatsheet.pdf', subjectIdx: 0, topicKey: 2 },
    { title: 'Normalization Tutorial Video', type: 'VIDEO', url: 'https://youtube.com/watch?v=example', subjectIdx: 0, topicKey: 3 },
    { title: 'ER Diagram Examples', type: 'LINK', url: 'https://www.geeksforgeeks.org/er-model/', subjectIdx: 0, topicKey: 1 },
    { title: 'OS Process Scheduling Notes', type: 'NOTE', content: 'Detailed notes on FCFS, SJF, Round Robin, and Priority scheduling algorithms with examples.', subjectIdx: 1, topicKey: 1 },
    { title: 'Virtual Memory Slides', type: 'SLIDE', url: '/resources/virtual-memory.pptx', subjectIdx: 1, topicKey: 2 },
    { title: 'DSA Problem Set — Arrays', type: 'PDF', url: '/resources/dsa-arrays-problems.pdf', subjectIdx: 2, topicKey: 0 },
    { title: 'Graph Algorithms Visualizer', type: 'LINK', url: 'https://visualgo.net/en/dfsbfs', subjectIdx: 2, topicKey: 2 },
    { title: 'TCP/IP Reference Guide', type: 'NOTE', content: 'Comprehensive reference for TCP/IP protocol suite, including all layers and their functions.', subjectIdx: 3, topicKey: 0 },
    { title: 'Agile Methodology Overview', type: 'NOTE', content: 'Complete guide to Agile, Scrum, Kanban, and XP methodologies with practical examples.', subjectIdx: 4, topicKey: 0 },
  ];

  for (const r of resourceData) {
    const topicsList = topicsMap[subjects[r.subjectIdx].id];
    await prisma.resource.create({
      data: {
        title: r.title,
        type: r.type,
        url: r.url || null,
        content: r.content || null,
        subjectId: subjects[r.subjectIdx].id,
        topicId: topicsList[r.topicKey]?.topic.id || null,
        uploadedBy: teachers[r.subjectIdx % 2 === 0 ? 0 : 1].userId,
      },
    });
  }
  console.log('  ✓ Created resources');

  // ─── QUIZZES & QUESTIONS ────────────────────────────────
  // DBMS Quiz 1: Normalization
  const dbmsQuiz1 = await prisma.quiz.create({
    data: {
      title: 'Normalization Fundamentals',
      description: 'Test your knowledge of database normalization concepts.',
      subjectId: subjects[0].id,
      topicId: topicsMap[subjects[0].id][3].topic.id,
      createdBy: teacherProfile1.userId,
      timeLimit: 15,
      passingScore: 60,
    },
  });

  const dbmsQuiz1Questions = [
    { text: 'Which normal form eliminates partial dependencies?', options: ['1NF', '2NF', '3NF', 'BCNF'], correct: 1, explanation: '2NF specifically addresses partial dependencies where a non-key attribute depends on only part of a composite primary key.', points: 10 },
    { text: 'A table with all atomic values and no repeating groups is in which normal form?', options: ['1NF', '2NF', '3NF', 'BCNF'], correct: 0, explanation: '1NF requires all attributes to contain atomic (indivisible) values.', points: 10 },
    { text: 'Which normal form removes transitive dependencies?', options: ['1NF', '2NF', '3NF', '4NF'], correct: 2, explanation: '3NF ensures that non-key attributes depend directly on the primary key, not on other non-key attributes.', points: 10 },
    { text: 'What does BCNF stand for?', options: ['Binary-Codd Normal Form', 'Boyce-Codd Normal Form', 'Basic-Codd Normal Form', 'Block-Codd Normal Form'], correct: 1, explanation: 'BCNF is named after Raymond Boyce and Edgar F. Codd.', points: 10 },
    { text: 'The primary goal of normalization is to:', options: ['Increase query speed', 'Reduce data redundancy', 'Add more tables', 'Increase storage space'], correct: 1, explanation: 'Normalization aims to reduce data redundancy and improve data integrity.', points: 10 },
  ];

  for (let i = 0; i < dbmsQuiz1Questions.length; i++) {
    const q = dbmsQuiz1Questions[i];
    await prisma.question.create({
      data: {
        quizId: dbmsQuiz1.id,
        text: q.text,
        options: JSON.stringify(q.options),
        correctAnswer: q.correct,
        explanation: q.explanation,
        points: q.points,
        order: i + 1,
      },
    });
  }

  // DBMS Quiz 2: SQL
  const dbmsQuiz2 = await prisma.quiz.create({
    data: {
      title: 'SQL Mastery Quiz',
      description: 'Test your SQL knowledge with practical questions.',
      subjectId: subjects[0].id,
      topicId: topicsMap[subjects[0].id][2].topic.id,
      createdBy: teacherProfile1.userId,
      timeLimit: 20,
      passingScore: 60,
    },
  });

  const sqlQuestions = [
    { text: 'Which SQL command is used to retrieve data from a database?', options: ['INSERT', 'UPDATE', 'SELECT', 'DELETE'], correct: 2, explanation: 'SELECT is the DML command used to query and retrieve data.', points: 10 },
    { text: 'Which JOIN returns all rows from both tables?', options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN'], correct: 3, explanation: 'FULL OUTER JOIN returns all rows from both tables, with NULL values for non-matching rows.', points: 10 },
    { text: 'What does GROUP BY do in SQL?', options: ['Sorts results', 'Groups rows with same values', 'Filters rows', 'Joins tables'], correct: 1, explanation: 'GROUP BY groups rows that have the same values in specified columns into summary rows.', points: 10 },
    { text: 'Which keyword is used with GROUP BY to filter groups?', options: ['WHERE', 'HAVING', 'FILTER', 'WHEN'], correct: 1, explanation: 'HAVING filters groups after aggregation, while WHERE filters rows before aggregation.', points: 10 },
  ];

  for (let i = 0; i < sqlQuestions.length; i++) {
    const q = sqlQuestions[i];
    await prisma.question.create({
      data: { quizId: dbmsQuiz2.id, text: q.text, options: JSON.stringify(q.options), correctAnswer: q.correct, explanation: q.explanation, points: q.points, order: i + 1 },
    });
  }

  // OS Quiz
  const osQuiz = await prisma.quiz.create({
    data: {
      title: 'Process Management Quiz',
      description: 'Test your understanding of OS processes and scheduling.',
      subjectId: subjects[1].id,
      topicId: topicsMap[subjects[1].id][1].topic.id,
      createdBy: teacherProfile2.userId,
      timeLimit: 15,
      passingScore: 60,
    },
  });

  const osQuestions = [
    { text: 'What is the main difference between a process and a thread?', options: ['Processes are faster', 'Threads share the same address space', 'Processes use less memory', 'Threads run sequentially'], correct: 1, explanation: 'Threads share the same address space within a process, making context switching faster.', points: 10 },
    { text: 'Which scheduling algorithm may cause starvation?', options: ['Round Robin', 'FCFS', 'SJF', 'All of the above'], correct: 2, explanation: 'Shortest Job First can cause starvation for longer processes if shorter ones keep arriving.', points: 10 },
    { text: 'What is a race condition?', options: ['When processes compete for CPU', 'When output depends on the order of uncontrolled events', 'When a process runs too fast', 'When memory is insufficient'], correct: 1, explanation: 'A race condition occurs when system behavior depends on the timing of uncontrollable events.', points: 10 },
  ];

  for (let i = 0; i < osQuestions.length; i++) {
    const q = osQuestions[i];
    await prisma.question.create({
      data: { quizId: osQuiz.id, text: q.text, options: JSON.stringify(q.options), correctAnswer: q.correct, explanation: q.explanation, points: q.points, order: i + 1 },
    });
  }

  // DSA Quiz
  const dsaQuiz = await prisma.quiz.create({
    data: {
      title: 'Data Structures Fundamentals',
      description: 'Test your knowledge of basic data structures.',
      subjectId: subjects[2].id,
      topicId: topicsMap[subjects[2].id][0].topic.id,
      createdBy: teacherProfile1.userId,
      timeLimit: 15,
      passingScore: 60,
    },
  });

  const dsaQuestions = [
    { text: 'What is the time complexity of binary search?', options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], correct: 1, explanation: 'Binary search halves the search space at each step, giving O(log n) complexity.', points: 10 },
    { text: 'Which data structure uses LIFO?', options: ['Queue', 'Stack', 'Array', 'Linked List'], correct: 1, explanation: 'A Stack follows Last In, First Out (LIFO) principle.', points: 10 },
    { text: 'What traversal visits root, left, right?', options: ['Inorder', 'Preorder', 'Postorder', 'Level-order'], correct: 1, explanation: 'Preorder traversal visits the root node first, then left subtree, then right subtree.', points: 10 },
  ];

  for (let i = 0; i < dsaQuestions.length; i++) {
    const q = dsaQuestions[i];
    await prisma.question.create({
      data: { quizId: dsaQuiz.id, text: q.text, options: JSON.stringify(q.options), correctAnswer: q.correct, explanation: q.explanation, points: q.points, order: i + 1 },
    });
  }

  console.log('  ✓ Created quizzes & questions');

  // ─── ACHIEVEMENTS ───────────────────────────────────────
  const achievementsData = [
    { name: 'First Session', description: 'Attend your first learning session', icon: '🎯', category: 'SESSION', criteria: '{"sessionsAttended": 1}', xpReward: 50 },
    { name: '5 Sessions Completed', description: 'Complete 5 learning sessions', icon: '📚', category: 'SESSION', criteria: '{"sessionsAttended": 5}', xpReward: 100 },
    { name: '10 Concepts Mastered', description: 'Master 10 concepts with 80%+ progress', icon: '🧠', category: 'MASTERY', criteria: '{"conceptsMastered": 10}', xpReward: 150 },
    { name: '7 Day Streak', description: 'Maintain a 7-day learning streak', icon: '🔥', category: 'STREAK', criteria: '{"streakDays": 7}', xpReward: 200 },
    { name: '30 Day Streak', description: 'Maintain a 30-day learning streak', icon: '⚡', category: 'STREAK', criteria: '{"streakDays": 30}', xpReward: 500 },
    { name: 'Quiz Master', description: 'Score 80%+ on 5 quizzes', icon: '🏆', category: 'QUIZ', criteria: '{"quizzesPassed": 5}', xpReward: 200 },
    { name: 'Perfect Score', description: 'Get 100% on any quiz', icon: '💯', category: 'QUIZ', criteria: '{"perfectScore": true}', xpReward: 150 },
    { name: 'Consistent Learner', description: 'Complete 20 learning sessions', icon: '🌟', category: 'SESSION', criteria: '{"sessionsAttended": 20}', xpReward: 300 },
    { name: '90% Understanding', description: 'Average understanding level of 4.5/5 across 5+ feedbacks', icon: '💡', category: 'MASTERY', criteria: '{"avgUnderstanding": 4.5}', xpReward: 250 },
    { name: 'Subject Champion', description: 'Achieve 90%+ progress in any subject', icon: '👑', category: 'MASTERY', criteria: '{"subjectProgress": 90}', xpReward: 400 },
    { name: 'Knowledge Seeker', description: 'Enroll in 5 or more subjects', icon: '🔍', category: 'GENERAL', criteria: '{"enrollments": 5}', xpReward: 100 },
    { name: 'AI Explorer', description: 'Have 3 conversations with LearnMate AI', icon: '🤖', category: 'GENERAL', criteria: '{"aiConversations": 3}', xpReward: 75 },
  ];

  const achievements = [];
  for (const a of achievementsData) {
    const ach = await prisma.achievement.create({ data: a });
    achievements.push(ach);
  }
  console.log('  ✓ Created 12 achievements');

  // ─── SAMPLE PROGRESS FOR DEMO STUDENTS ──────────────────
  // Rahul: Good progress in DBMS (60%), moderate in OS (30%), started DSA (15%)
  const rahul = studentProfiles[0];
  const dbmsTopicsData = topicsMap[subjects[0].id];

  // DBMS: Topics 1 and 2 fully complete, topic 3 partially
  for (const concept of dbmsTopicsData[0].concepts) {
    await prisma.studentProgress.create({
      data: { studentId: rahul.id, subjectId: subjects[0].id, topicId: dbmsTopicsData[0].topic.id, conceptId: concept.id, progressPercent: 100 },
    });
  }
  for (const concept of dbmsTopicsData[1].concepts) {
    await prisma.studentProgress.create({
      data: { studentId: rahul.id, subjectId: subjects[0].id, topicId: dbmsTopicsData[1].topic.id, conceptId: concept.id, progressPercent: 100 },
    });
  }
  // Partial progress on SQL topic
  for (let i = 0; i < 3; i++) {
    await prisma.studentProgress.create({
      data: { studentId: rahul.id, subjectId: subjects[0].id, topicId: dbmsTopicsData[2].topic.id, conceptId: dbmsTopicsData[2].concepts[i].id, progressPercent: i < 2 ? 100 : 50 },
    });
  }
  // Subject-level progress
  await prisma.studentProgress.create({
    data: { studentId: rahul.id, subjectId: subjects[0].id, progressPercent: 58 },
  });

  // OS: First topic complete
  const osTopicsData = topicsMap[subjects[1].id];
  for (const concept of osTopicsData[0].concepts) {
    await prisma.studentProgress.create({
      data: { studentId: rahul.id, subjectId: subjects[1].id, topicId: osTopicsData[0].topic.id, conceptId: concept.id, progressPercent: 100 },
    });
  }
  await prisma.studentProgress.create({
    data: { studentId: rahul.id, subjectId: subjects[1].id, progressPercent: 21 },
  });

  // DSA: Minimal progress
  const dsaTopicsData = topicsMap[subjects[2].id];
  await prisma.studentProgress.create({
    data: { studentId: rahul.id, subjectId: subjects[2].id, topicId: dsaTopicsData[0].topic.id, conceptId: dsaTopicsData[0].concepts[0].id, progressPercent: 100 },
  });
  await prisma.studentProgress.create({
    data: { studentId: rahul.id, subjectId: subjects[2].id, progressPercent: 8 },
  });

  // Arjun: high progress everywhere
  const arjun = studentProfiles[2];
  for (const subjectIdx of [0, 1, 2]) {
    const topicData = topicsMap[subjects[subjectIdx].id];
    for (const td of topicData) {
      for (const concept of td.concepts) {
        await prisma.studentProgress.create({
          data: { studentId: arjun.id, subjectId: subjects[subjectIdx].id, topicId: td.topic.id, conceptId: concept.id, progressPercent: Math.random() > 0.2 ? 100 : 70 },
        });
      }
    }
    await prisma.studentProgress.create({
      data: { studentId: arjun.id, subjectId: subjects[subjectIdx].id, progressPercent: subjectIdx === 0 ? 85 : subjectIdx === 1 ? 70 : 75 },
    });
  }

  console.log('  ✓ Created student progress records');

  // ─── SESSION ATTENDANCE ─────────────────────────────────
  // Rahul attended 5 completed sessions
  const completedSessions = sessionsCreated.filter(s => s.status === 'COMPLETED');
  for (let i = 0; i < Math.min(5, completedSessions.length); i++) {
    await prisma.sessionAttendance.create({
      data: { sessionId: completedSessions[i].id, studentId: rahul.id, status: 'PRESENT' },
    });
  }
  // Arjun attended all
  for (const s of completedSessions) {
    await prisma.sessionAttendance.create({
      data: { sessionId: s.id, studentId: arjun.id, status: 'PRESENT' },
    });
  }

  console.log('  ✓ Created session attendance records');

  // ─── LEARNING FEEDBACK ──────────────────────────────────
  // Rahul: feedbacks for completed concepts
  for (const concept of dbmsTopicsData[0].concepts) {
    await prisma.learningFeedback.create({
      data: { studentId: rahul.id, conceptId: concept.id, understandingLevel: 4, notes: 'Understood well' },
    });
  }
  for (const concept of dbmsTopicsData[1].concepts) {
    await prisma.learningFeedback.create({
      data: { studentId: rahul.id, conceptId: concept.id, understandingLevel: 3, notes: 'Need more practice' },
    });
  }

  console.log('  ✓ Created learning feedback');

  // ─── QUIZ ATTEMPTS ──────────────────────────────────────
  // Rahul took DBMS Quiz 1: scored 80%
  await prisma.quizAttempt.create({
    data: {
      quizId: dbmsQuiz1.id,
      studentId: rahul.id,
      score: 80,
      totalPoints: 50,
      answers: JSON.stringify({ 0: 1, 1: 0, 2: 2, 3: 1, 4: 1 }),
      completedAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
    },
  });

  // Arjun took multiple quizzes with high scores
  await prisma.quizAttempt.create({
    data: {
      quizId: dbmsQuiz1.id, studentId: arjun.id, score: 100, totalPoints: 50,
      answers: JSON.stringify({ 0: 1, 1: 0, 2: 2, 3: 1, 4: 1 }),
      completedAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
    },
  });
  await prisma.quizAttempt.create({
    data: {
      quizId: dbmsQuiz2.id, studentId: arjun.id, score: 90, totalPoints: 40,
      answers: JSON.stringify({ 0: 2, 1: 3, 2: 1, 3: 1 }),
      completedAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
    },
  });

  console.log('  ✓ Created quiz attempts');

  // ─── LEARNING STREAKS ───────────────────────────────────
  await prisma.learningStreak.create({
    data: { studentId: rahul.id, currentStreak: 5, longestStreak: 12, lastActivityDate: new Date() },
  });
  await prisma.learningStreak.create({
    data: { studentId: arjun.id, currentStreak: 14, longestStreak: 28, lastActivityDate: new Date() },
  });
  await prisma.learningStreak.create({
    data: { studentId: studentProfiles[1].id, currentStreak: 2, longestStreak: 5, lastActivityDate: new Date() },
  });

  console.log('  ✓ Created learning streaks');

  // ─── STUDENT ACHIEVEMENTS ───────────────────────────────
  // Rahul: First Session, 5 Sessions Completed
  await prisma.studentAchievement.create({
    data: { studentId: rahul.id, achievementId: achievements[0].id }, // First Session
  });
  await prisma.studentAchievement.create({
    data: { studentId: rahul.id, achievementId: achievements[1].id }, // 5 Sessions
  });

  // Arjun: Multiple achievements
  await prisma.studentAchievement.create({ data: { studentId: arjun.id, achievementId: achievements[0].id } }); // First Session
  await prisma.studentAchievement.create({ data: { studentId: arjun.id, achievementId: achievements[1].id } }); // 5 Sessions
  await prisma.studentAchievement.create({ data: { studentId: arjun.id, achievementId: achievements[2].id } }); // 10 Concepts
  await prisma.studentAchievement.create({ data: { studentId: arjun.id, achievementId: achievements[3].id } }); // 7 Day Streak
  await prisma.studentAchievement.create({ data: { studentId: arjun.id, achievementId: achievements[6].id } }); // Perfect Score
  await prisma.studentAchievement.create({ data: { studentId: arjun.id, achievementId: achievements[10].id } }); // Knowledge Seeker

  console.log('  ✓ Created student achievements');

  // ─── RECOMMENDATIONS ────────────────────────────────────
  await prisma.recommendation.create({
    data: {
      studentId: rahul.id, type: 'REVISE', title: 'Revise Normalization',
      description: 'Your understanding of Normalization is at 45%. Review Normal Forms to strengthen your foundation.',
      reason: 'Low progress in DBMS', priority: 90, relatedSubjectId: subjects[0].id,
    },
  });
  await prisma.recommendation.create({
    data: {
      studentId: rahul.id, type: 'PRACTICE', title: 'Practice SQL Queries',
      description: 'Take more practice quizzes on SQL to improve your query writing skills.',
      reason: 'Incomplete SQL topic', priority: 80, relatedSubjectId: subjects[0].id,
    },
  });
  await prisma.recommendation.create({
    data: {
      studentId: rahul.id, type: 'WATCH', title: 'Attend OS Sessions',
      description: "You've completed 21% of Operating Systems. Attending sessions will help you catch up.",
      reason: 'Low overall progress in OS', priority: 70, relatedSubjectId: subjects[1].id,
    },
  });
  await prisma.recommendation.create({
    data: {
      studentId: rahul.id, type: 'EXPLORE', title: 'Start Linked Lists',
      description: "You haven't explored this DSA topic yet. Begin learning to expand your knowledge.",
      reason: 'New topic in DSA', priority: 50, relatedSubjectId: subjects[2].id,
    },
  });

  console.log('  ✓ Created recommendations');

  // ─── AI CONVERSATIONS ───────────────────────────────────
  const aiConv1 = await prisma.aIConversation.create({
    data: {
      studentId: rahul.id,
      title: 'Help with Normalization',
      subjectId: subjects[0].id,
      topicId: topicsMap[subjects[0].id][3].topic.id,
    },
  });

  await prisma.aIMessage.create({
    data: { conversationId: aiConv1.id, role: 'user', content: 'Can you explain normalization in simple terms?' },
  });
  await prisma.aIMessage.create({
    data: {
      conversationId: aiConv1.id, role: 'assistant',
      content: "Of course! 🎓\n\n**Normalization** is like organizing your closet. Imagine you have clothes thrown everywhere — duplicated, messy, hard to find things.\n\nNormalization helps you:\n1. **Remove duplicates** (reduce redundancy)\n2. **Organize logically** (group related data)\n3. **Make updates easier** (change in one place)\n\nThere are levels called **Normal Forms**:\n- **1NF**: No repeating groups, atomic values only\n- **2NF**: Remove partial dependencies\n- **3NF**: Remove transitive dependencies\n- **BCNF**: Every determinant is a candidate key\n\nWould you like me to walk through an example?",
    },
  });
  await prisma.aIMessage.create({
    data: { conversationId: aiConv1.id, role: 'user', content: 'Yes, give me an example of converting to 2NF' },
  });
  await prisma.aIMessage.create({
    data: {
      conversationId: aiConv1.id, role: 'assistant',
      content: "Let's walk through a **2NF example**! 📝\n\n**Original Table (Student_Course)**:\n```\n| StudentID | CourseID | CourseName | Instructor | Grade |\n|-----------|----------|------------|------------|-------|\n| S1        | C1       | DBMS       | Dr. Smith  | A     |\n| S1        | C2       | OS         | Dr. Jones  | B     |\n| S2        | C1       | DBMS       | Dr. Smith  | B+    |\n```\n\n**Primary Key**: (StudentID, CourseID)\n\n**Problem**: `CourseName` and `Instructor` depend only on `CourseID`, not the full primary key. This is a **partial dependency**.\n\n**Solution — Split into two tables**:\n\n**Table 1: Enrollment**\n```\n| StudentID | CourseID | Grade |\n|-----------|----------|-------|\n| S1        | C1       | A     |\n| S1        | C2       | B     |\n| S2        | C1       | B+    |\n```\n\n**Table 2: Course**\n```\n| CourseID | CourseName | Instructor |\n|----------|------------|------------|\n| C1       | DBMS       | Dr. Smith  |\n| C2       | OS         | Dr. Jones  |\n```\n\nNow both tables are in **2NF**! 🎉\n\nKey takeaway: Remove attributes that depend on only PART of the primary key.",
    },
  });

  console.log('  ✓ Created AI conversations');

  // ─── NOTIFICATIONS ──────────────────────────────────────
  await prisma.notification.create({
    data: { userId: studentUsers[0].id, title: 'Welcome to Learnova! 🎉', message: 'Start exploring your subjects and begin your learning journey.', type: 'INFO' },
  });
  await prisma.notification.create({
    data: { userId: studentUsers[0].id, title: 'Achievement Unlocked! 🏆', message: "You've earned the 'First Session' achievement. Keep going!", type: 'ACHIEVEMENT' },
  });
  await prisma.notification.create({
    data: { userId: studentUsers[0].id, title: 'New Session Available 📅', message: 'SQL Fundamentals live session is starting soon. Join now!', type: 'SESSION' },
  });
  await prisma.notification.create({
    data: { userId: studentUsers[0].id, title: 'Keep Your Streak! 🔥', message: "You're on a 5-day streak. Don't miss today's session!", type: 'WARNING', read: true },
  });

  console.log('  ✓ Created notifications');

  console.log('\n✅ Seeding complete!');
  console.log('\n📋 Demo Credentials:');
  console.log('  Admin:   admin@learnova.com / admin123');
  console.log('  Teacher: prof.sharma@learnova.com / teacher123');
  console.log('  Teacher: prof.kumar@learnova.com / teacher123');
  console.log('  Student: rahul@learnova.com / student123');
  console.log('  Student: priya@learnova.com / student123');
  console.log('  Student: arjun@learnova.com / student123');
  console.log('  Student: sneha@learnova.com / student123');
  console.log('  Student: vikram@learnova.com / student123');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
