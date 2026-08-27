import {
  Exam,
  ExamPaper,
  Subject,
  Topic,
  Question,
  Test,
  TestSeries,
  PreviousYearPaper,
  CurrentAffair,
  StudyMaterial,
  DailyQuiz,
  TestAttempt,
  BookmarkItem,
  WrongQuestionItem,
  User,
  AIQuestionGenParams,
  PerformanceSummary,
} from '../types';
import {
  SEED_EXAMS,
  SEED_PAPERS,
  SEED_SUBJECTS,
  SEED_TOPICS,
  SEED_QUESTIONS,
  SEED_TESTS,
  SEED_TEST_SERIES,
  SEED_PREVIOUS_PAPERS,
  SEED_CURRENT_AFFAIRS,
  SEED_STUDY_MATERIALS,
  SEED_DAILY_QUIZ,
} from '../data/seedData';
import { GoogleGenAI, Type } from '@google/genai';

interface DatabaseSchema {
  users: User[];
  exams: Exam[];
  papers: ExamPaper[];
  subjects: Subject[];
  topics: Topic[];
  questions: Question[];
  tests: Test[];
  testSeries: TestSeries[];
  previousPapers: PreviousYearPaper[];
  currentAffairs: CurrentAffair[];
  studyMaterials: StudyMaterial[];
  dailyQuizzes: DailyQuiz[];
  attempts: TestAttempt[];
  bookmarks: BookmarkItem[];
  wrongQuestions: WrongQuestionItem[];
}

const STORAGE_KEY = 'parikshaprep_db_v1';

class DatabaseStore {
  private db: DatabaseSchema;

  constructor() {
    this.db = this.loadDatabase();
  }

  private loadDatabase(): DatabaseSchema {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);

          // Auto-merge & update seed exams
          const examMap = new Map<string, Exam>((parsed.exams || []).map((e: Exam) => [e.id, e]));
          SEED_EXAMS.forEach((se) => {
            const existing = examMap.get(se.id);
            examMap.set(se.id, existing ? { ...existing, ...se, is_active: se.is_active } : se);
          });
          parsed.exams = Array.from(examMap.values());

          // Auto-merge & update papers
          const paperMap = new Map<string, ExamPaper>((parsed.papers || []).map((p: ExamPaper) => [p.id, p]));
          SEED_PAPERS.forEach((sp) => {
            const existing = paperMap.get(sp.id);
            paperMap.set(sp.id, existing ? { ...existing, ...sp } : sp);
          });
          parsed.papers = Array.from(paperMap.values());

          // Auto-merge & update subjects
          const subjectMap = new Map<string, Subject>((parsed.subjects || []).map((s: Subject) => [s.id, s]));
          SEED_SUBJECTS.forEach((ss) => {
            const existing = subjectMap.get(ss.id);
            subjectMap.set(ss.id, existing ? { ...existing, ...ss } : ss);
          });
          const obsoleteSubjects = ['sub_shi_public_health', 'sub_shi_waste_mgmt', 'sub_shi_communicable'];
          parsed.subjects = Array.from(subjectMap.values()).filter((s) => !obsoleteSubjects.includes(s.id));

          // Auto-merge & update topics
          const topicMap = new Map<string, Topic>((parsed.topics || []).map((t: Topic) => [t.id, t]));
          SEED_TOPICS.forEach((st) => {
            const existing = topicMap.get(st.id);
            topicMap.set(st.id, existing ? { ...existing, ...st } : st);
          });
          const obsoleteTopics = ['topic_shi_water_purif', 'topic_shi_bmw', 'topic_shi_vector_control', 'topic_shi_immunization'];
          parsed.topics = Array.from(topicMap.values()).filter((t) => !obsoleteTopics.includes(t.id));

          // Auto-merge & update questions
          const questionMap = new Map<string, Question>((parsed.questions || []).map((q: Question) => [q.id, q]));
          SEED_QUESTIONS.forEach((sq) => {
            const existing = questionMap.get(sq.id);
            questionMap.set(sq.id, existing ? { ...existing, ...sq } : sq);
          });
          const obsoleteQuestions = ['q_shi_1', 'q_shi_2', 'q_shi_3', 'q_shi_4', 'q_shi_5'];
          parsed.questions = Array.from(questionMap.values()).filter(
            (q) => !obsoleteQuestions.includes(q.id) && !obsoleteSubjects.includes(q.subject_id)
          );

          // Auto-merge & update tests
          const testMap = new Map<string, Test>((parsed.tests || []).map((t: Test) => [t.id, t]));
          SEED_TESTS.forEach((st) => {
            const existing = testMap.get(st.id);
            testMap.set(st.id, existing ? { ...existing, ...st } : st);
          });
          parsed.tests = Array.from(testMap.values());

          // Auto-merge & update test series
          const seriesMap = new Map<string, TestSeries>((parsed.testSeries || []).map((ts: TestSeries) => [ts.id, ts]));
          SEED_TEST_SERIES.forEach((sts) => {
            const existing = seriesMap.get(sts.id);
            seriesMap.set(sts.id, existing ? { ...existing, ...sts } : sts);
          });
          parsed.testSeries = Array.from(seriesMap.values());

          // Auto-merge & update previous papers
          const pypMap = new Map<string, PreviousYearPaper>((parsed.previousPapers || []).map((pyp: PreviousYearPaper) => [pyp.id, pyp]));
          SEED_PREVIOUS_PAPERS.forEach((spyp) => {
            const existing = pypMap.get(spyp.id);
            pypMap.set(spyp.id, existing ? { ...existing, ...spyp } : spyp);
          });
          parsed.previousPapers = Array.from(pypMap.values());

          // Auto-merge & update study materials
          const smMap = new Map<string, StudyMaterial>((parsed.studyMaterials || []).map((sm: StudyMaterial) => [sm.id, sm]));
          SEED_STUDY_MATERIALS.forEach((ssm) => {
            const existing = smMap.get(ssm.id);
            smMap.set(ssm.id, existing ? { ...existing, ...ssm } : ssm);
          });
          parsed.studyMaterials = Array.from(smMap.values()).filter((sm) => sm.id !== 'sm_3');

          this.saveDatabase(parsed);
          return parsed;
        }
      }
    } catch (err) {
      console.error('Error loading database from storage, reinitializing with seed data', err);
    }

    const defaultDb: DatabaseSchema = {
      users: [
        {
          id: 'user_student_1',
          name: 'Aniket Sharma',
          email: 'aniket@student.com',
          role: 'student',
          preferred_language: 'en',
          target_exam_id: 'exam_mahatet',
          is_active: true,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          streak_count: 5,
          last_active_date: new Date().toISOString().split('T')[0],
          xp_points: 350,
          level: 3,
          badges: ['First Test Passed', '5-Day Streak', 'Math Master'],
        },
        {
          id: 'user_admin_1',
          name: 'Platform Admin',
          email: 'admin@parikshaprep.com',
          role: 'admin',
          preferred_language: 'en',
          is_active: true,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ],
      exams: SEED_EXAMS,
      papers: SEED_PAPERS,
      subjects: SEED_SUBJECTS,
      topics: SEED_TOPICS,
      questions: SEED_QUESTIONS,
      tests: SEED_TESTS,
      testSeries: SEED_TEST_SERIES,
      previousPapers: SEED_PREVIOUS_PAPERS,
      currentAffairs: SEED_CURRENT_AFFAIRS,
      studyMaterials: SEED_STUDY_MATERIALS,
      dailyQuizzes: [SEED_DAILY_QUIZ],
      attempts: [],
      bookmarks: [],
      wrongQuestions: [],
    };

    this.saveDatabase(defaultDb);
    return defaultDb;
  }

  private saveDatabase(data?: DatabaseSchema) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data || this.db));
      }
    } catch (err) {
      console.error('Failed to save database:', err);
    }
  }

  // EXAMS
  getExams(includeInactive = false): Exam[] {
    if (includeInactive) return this.db.exams;
    return this.db.exams.filter((e) => e.is_active !== false);
  }

  getExamById(id: string): Exam | undefined {
    return this.db.exams.find((e) => e.id === id);
  }

  saveExam(examData: Partial<Exam>): Exam {
    const existingIndex = this.db.exams.findIndex((e) => e.id === examData.id);
    const now = new Date().toISOString();
    let exam: Exam;

    if (existingIndex >= 0) {
      exam = { ...this.db.exams[existingIndex], ...examData, updated_at: now };
      this.db.exams[existingIndex] = exam;
    } else {
      exam = {
        id: examData.id || `exam_${Date.now()}`,
        name: examData.name || 'New Exam',
        short_name: examData.short_name || 'EXAM',
        description: examData.description || '',
        logo: examData.logo || '📚',
        category: examData.category || 'General',
        exam_type: examData.exam_type || 'Competitive',
        language: examData.language || ['en'],
        is_active: examData.is_active ?? true,
        display_order: examData.display_order || this.db.exams.length + 1,
        created_at: now,
        updated_at: now,
      };
      this.db.exams.push(exam);
    }
    this.saveDatabase();
    return exam;
  }

  deleteExam(id: string): boolean {
    const initialLength = this.db.exams.length;
    this.db.exams = this.db.exams.filter((e) => e.id !== id);
    this.saveDatabase();
    return this.db.exams.length < initialLength;
  }

  // PAPERS
  getPapers(examId?: string): ExamPaper[] {
    if (examId) {
      return this.db.papers.filter((p) => p.exam_id === examId);
    }
    return this.db.papers;
  }

  savePaper(paperData: Partial<ExamPaper>): ExamPaper {
    const idx = this.db.papers.findIndex((p) => p.id === paperData.id);
    let paper: ExamPaper;
    if (idx >= 0) {
      paper = { ...this.db.papers[idx], ...paperData };
      this.db.papers[idx] = paper;
    } else {
      paper = {
        id: paperData.id || `paper_${Date.now()}`,
        exam_id: paperData.exam_id || '',
        name: paperData.name || 'New Paper',
        description: paperData.description || '',
        duration_minutes: paperData.duration_minutes || 120,
        total_marks: paperData.total_marks || 100,
        negative_marking: paperData.negative_marking || 0,
        is_active: paperData.is_active ?? true,
      };
      this.db.papers.push(paper);
    }
    this.saveDatabase();
    return paper;
  }

  // SUBJECTS
  getSubjects(examId?: string): Subject[] {
    if (examId) {
      return this.db.subjects.filter((s) => s.exam_id === examId);
    }
    return this.db.subjects;
  }

  saveSubject(subjectData: Partial<Subject>): Subject {
    const idx = this.db.subjects.findIndex((s) => s.id === subjectData.id);
    let subject: Subject;
    if (idx >= 0) {
      subject = { ...this.db.subjects[idx], ...subjectData };
      this.db.subjects[idx] = subject;
    } else {
      subject = {
        id: subjectData.id || `sub_${Date.now()}`,
        exam_id: subjectData.exam_id || '',
        name: subjectData.name || 'New Subject',
        description: subjectData.description || '',
        icon: subjectData.icon || 'BookOpen',
        display_order: subjectData.display_order || this.db.subjects.length + 1,
        is_active: subjectData.is_active ?? true,
      };
      this.db.subjects.push(subject);
    }
    this.saveDatabase();
    return subject;
  }

  // TOPICS
  getTopics(subjectId?: string): Topic[] {
    if (subjectId) {
      return this.db.topics.filter((t) => t.subject_id === subjectId);
    }
    return this.db.topics;
  }

  saveTopic(topicData: Partial<Topic>): Topic {
    const idx = this.db.topics.findIndex((t) => t.id === topicData.id);
    let topic: Topic;
    if (idx >= 0) {
      topic = { ...this.db.topics[idx], ...topicData };
      this.db.topics[idx] = topic;
    } else {
      topic = {
        id: topicData.id || `topic_${Date.now()}`,
        subject_id: topicData.subject_id || '',
        name: topicData.name || 'New Topic',
        description: topicData.description || '',
        parent_topic_id: topicData.parent_topic_id || null,
        display_order: topicData.display_order || this.db.topics.length + 1,
        is_active: topicData.is_active ?? true,
      };
      this.db.topics.push(topic);
    }
    this.saveDatabase();
    return topic;
  }

  // QUESTIONS
  getQuestions(filter?: {
    exam_id?: string;
    paper_id?: string;
    subject_id?: string;
    topic_id?: string;
    difficulty?: string;
    status?: string;
    search?: string;
    limit?: number;
  }): Question[] {
    let list = this.db.questions;

    if (filter) {
      if (filter.exam_id) list = list.filter((q) => q.exam_id === filter.exam_id);
      if (filter.paper_id) list = list.filter((q) => q.paper_id === filter.paper_id);
      if (filter.subject_id) list = list.filter((q) => q.subject_id === filter.subject_id);
      if (filter.topic_id) list = list.filter((q) => q.topic_id === filter.topic_id);
      if (filter.difficulty) list = list.filter((q) => q.difficulty === filter.difficulty);
      if (filter.status) list = list.filter((q) => q.status === filter.status);
      if (filter.search) {
        const query = filter.search.toLowerCase();
        list = list.filter(
          (q) =>
            q.question_text.toLowerCase().includes(query) ||
            q.option_a.toLowerCase().includes(query) ||
            q.option_b.toLowerCase().includes(query) ||
            q.explanation?.toLowerCase().includes(query)
        );
      }
      if (filter.limit && filter.limit > 0) {
        list = list.slice(0, filter.limit);
      }
    }
    return list;
  }

  getQuestionById(id: string): Question | undefined {
    return this.db.questions.find((q) => q.id === id);
  }

  saveQuestion(qData: Partial<Question>): Question {
    const idx = this.db.questions.findIndex((q) => q.id === qData.id);
    const now = new Date().toISOString();
    let q: Question;

    if (idx >= 0) {
      q = { ...this.db.questions[idx], ...qData, updated_at: now };
      this.db.questions[idx] = q;
    } else {
      q = {
        id: qData.id || `q_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        question_text: qData.question_text || '',
        question_type: qData.question_type || 'mcq',
        exam_id: qData.exam_id || '',
        paper_id: qData.paper_id || '',
        subject_id: qData.subject_id || '',
        topic_id: qData.topic_id || '',
        option_a: qData.option_a || '',
        option_b: qData.option_b || '',
        option_c: qData.option_c || '',
        option_d: qData.option_d || '',
        correct_answer: qData.correct_answer || 'a',
        explanation: qData.explanation || '',
        short_explanation: qData.short_explanation || '',
        trick: qData.trick || '',
        difficulty: qData.difficulty || 'medium',
        language: qData.language || 'en',
        status: qData.status || 'published',
        is_ai_generated: qData.is_ai_generated || false,
        created_at: now,
        updated_at: now,
        translations: qData.translations || {},
      };
      this.db.questions.push(q);
    }
    this.saveDatabase();
    return q;
  }

  deleteQuestion(id: string): boolean {
    const initial = this.db.questions.length;
    this.db.questions = this.db.questions.filter((q) => q.id !== id);
    this.saveDatabase();
    return this.db.questions.length < initial;
  }

  // TESTS
  getTests(examId?: string): Test[] {
    if (examId) {
      return this.db.tests.filter((t) => t.exam_id === examId);
    }
    return this.db.tests;
  }

  getTestById(id: string): Test | undefined {
    let test = this.db.tests.find((t) => t.id === id);
    if (!test && (id === 'test_shi_cbt_170' || id === 'test_shi_cbt_mock_1')) {
      test = this.db.tests.find((t) => t.id === 'test_shi_cbt_mock_1' || t.id === 'test_shi_cbt_170') || this.db.tests.find((t) => t.exam_id === 'exam_shi');
    }
    return test;
  }

  saveTest(testData: Partial<Test>): Test {
    const idx = this.db.tests.findIndex((t) => t.id === testData.id);
    const now = new Date().toISOString();
    let test: Test;

    if (idx >= 0) {
      test = { ...this.db.tests[idx], ...testData, updated_at: now };
      this.db.tests[idx] = test;
    } else {
      test = {
        id: testData.id || `test_${Date.now()}`,
        title: testData.title || 'New Test',
        exam_id: testData.exam_id || '',
        paper_id: testData.paper_id || '',
        description: testData.description || '',
        duration_minutes: testData.duration_minutes || 60,
        total_questions: testData.total_questions || 10,
        marks_per_question: testData.marks_per_question || 1,
        negative_marks: testData.negative_marks || 0,
        passing_marks: testData.passing_marks || 5,
        question_selection_type: testData.question_selection_type || 'fixed',
        question_ids: testData.question_ids || [],
        status: testData.status || 'published',
        created_at: now,
        updated_at: now,
      };
      this.db.tests.push(test);
    }
    this.saveDatabase();
    return test;
  }

  // TEST SERIES
  getTestSeries(examId?: string): TestSeries[] {
    if (examId) {
      return this.db.testSeries.filter((ts) => ts.exam_id === examId);
    }
    return this.db.testSeries;
  }

  saveTestSeries(tsData: Partial<TestSeries>): TestSeries {
    const idx = this.db.testSeries.findIndex((ts) => ts.id === tsData.id);
    let ts: TestSeries;
    if (idx >= 0) {
      ts = { ...this.db.testSeries[idx], ...tsData };
      this.db.testSeries[idx] = ts;
    } else {
      ts = {
        id: tsData.id || `series_${Date.now()}`,
        name: tsData.name || 'New Test Series',
        description: tsData.description || '',
        exam_id: tsData.exam_id || '',
        total_tests: tsData.total_tests || 0,
        is_free: tsData.is_free ?? true,
        status: tsData.status || 'published',
        tests: tsData.tests || [],
        created_at: new Date().toISOString(),
      };
      this.db.testSeries.push(ts);
    }
    this.saveDatabase();
    return ts;
  }

  // ATTEMPTS & SUBMISSION
  saveAttempt(attempt: TestAttempt): TestAttempt {
    const idx = this.db.attempts.findIndex((a) => a.id === attempt.id);
    if (idx >= 0) {
      this.db.attempts[idx] = attempt;
    } else {
      this.db.attempts.push(attempt);
    }

    // Process wrong questions into Wrong Questions table
    if (attempt.status === 'completed' && attempt.answers) {
      Object.entries(attempt.answers).forEach(([qId, ans]) => {
        if (!ans.is_correct && ans.selected_answer) {
          const exists = this.db.wrongQuestions.some(
            (wq) => wq.user_id === attempt.user_id && wq.question_id === qId
          );
          if (!exists) {
            this.db.wrongQuestions.push({
              id: `wq_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
              user_id: attempt.user_id,
              question_id: qId,
              attempt_id: attempt.id,
              created_at: new Date().toISOString(),
            });
          }
        }
      });
    }

    this.saveDatabase();
    return attempt;
  }

  getAttempts(userId: string): TestAttempt[] {
    return this.db.attempts.filter((a) => a.user_id === userId);
  }

  // BOOKMARKS
  getBookmarks(userId: string): BookmarkItem[] {
    return this.db.bookmarks
      .filter((b) => b.user_id === userId)
      .map((b) => ({
        ...b,
        question: this.getQuestionById(b.question_id),
      }));
  }

  toggleBookmark(userId: string, questionId: string): { isBookmarked: boolean } {
    const idx = this.db.bookmarks.findIndex(
      (b) => b.user_id === userId && b.question_id === questionId
    );
    if (idx >= 0) {
      this.db.bookmarks.splice(idx, 1);
      this.saveDatabase();
      return { isBookmarked: false };
    } else {
      this.db.bookmarks.push({
        id: `bm_${Date.now()}`,
        user_id: userId,
        question_id: questionId,
        created_at: new Date().toISOString(),
      });
      this.saveDatabase();
      return { isBookmarked: true };
    }
  }

  // WRONG QUESTIONS
  getWrongQuestions(userId: string): WrongQuestionItem[] {
    return this.db.wrongQuestions
      .filter((wq) => wq.user_id === userId)
      .map((wq) => ({
        ...wq,
        question: this.getQuestionById(wq.question_id),
      }))
      .filter((wq) => wq.question !== undefined);
  }

  removeWrongQuestion(userId: string, questionId: string): boolean {
    const initial = this.db.wrongQuestions.length;
    this.db.wrongQuestions = this.db.wrongQuestions.filter(
      (wq) => !(wq.user_id === userId && wq.question_id === questionId)
    );
    this.saveDatabase();
    return this.db.wrongQuestions.length < initial;
  }

  // PREVIOUS PAPERS
  getPreviousPapers(examId?: string): PreviousYearPaper[] {
    if (examId) {
      return this.db.previousPapers.filter((p) => p.exam_id === examId);
    }
    return this.db.previousPapers;
  }

  savePreviousPaper(paperData: Partial<PreviousYearPaper>): PreviousYearPaper {
    const idx = this.db.previousPapers.findIndex((p) => p.id === paperData.id);
    let paper: PreviousYearPaper;
    if (idx >= 0) {
      paper = { ...this.db.previousPapers[idx], ...paperData };
      this.db.previousPapers[idx] = paper;
    } else {
      paper = {
        id: paperData.id || `pyp_${Date.now()}`,
        exam_id: paperData.exam_id || '',
        year: paperData.year || new Date().getFullYear(),
        title: paperData.title || 'Previous Year Paper',
        duration_minutes: paperData.duration_minutes || 150,
        total_marks: paperData.total_marks || 150,
        is_online_available: paperData.is_online_available ?? false,
        status: paperData.status || 'published',
        created_at: new Date().toISOString(),
      };
      this.db.previousPapers.push(paper);
    }
    this.saveDatabase();
    return paper;
  }

  // CURRENT AFFAIRS
  getCurrentAffairs(): CurrentAffair[] {
    return this.db.currentAffairs;
  }

  saveCurrentAffair(caData: Partial<CurrentAffair>): CurrentAffair {
    const idx = this.db.currentAffairs.findIndex((c) => c.id === caData.id);
    let ca: CurrentAffair;
    if (idx >= 0) {
      ca = { ...this.db.currentAffairs[idx], ...caData };
      this.db.currentAffairs[idx] = ca;
    } else {
      ca = {
        id: caData.id || `ca_${Date.now()}`,
        title: caData.title || '',
        description: caData.description || '',
        category: caData.category || 'National',
        date: caData.date || new Date().toISOString().split('T')[0],
        source: caData.source || 'Verified Source',
        language: caData.language || 'en',
        status: caData.status || 'published',
        created_at: new Date().toISOString(),
      };
      this.db.currentAffairs.push(ca);
    }
    this.saveDatabase();
    return ca;
  }

  // STUDY MATERIALS
  getStudyMaterials(subjectId?: string): StudyMaterial[] {
    if (subjectId) {
      return this.db.studyMaterials.filter((sm) => sm.subject_id === subjectId);
    }
    return this.db.studyMaterials;
  }

  saveStudyMaterial(smData: Partial<StudyMaterial>): StudyMaterial {
    const idx = this.db.studyMaterials.findIndex((sm) => sm.id === smData.id);
    let sm: StudyMaterial;
    if (idx >= 0) {
      sm = { ...this.db.studyMaterials[idx], ...smData };
      this.db.studyMaterials[idx] = sm;
    } else {
      sm = {
        id: smData.id || `sm_${Date.now()}`,
        title: smData.title || '',
        description: smData.description || '',
        exam_id: smData.exam_id || '',
        subject_id: smData.subject_id || '',
        type: smData.type || 'notes',
        language: smData.language || 'en',
        is_free: smData.is_free ?? true,
        status: smData.status || 'published',
        created_at: new Date().toISOString(),
      };
      this.db.studyMaterials.push(sm);
    }
    this.saveDatabase();
    return sm;
  }

  // DAILY QUIZ
  getTodayDailyQuiz(): DailyQuiz {
    const todayStr = new Date().toISOString().split('T')[0];
    let quiz = this.db.dailyQuizzes.find((q) => q.date === todayStr);
    if (!quiz) {
      quiz = {
        id: `daily_${todayStr}`,
        date: todayStr,
        title: `Daily Challenge Quiz - ${todayStr}`,
        exam_id: this.db.exams[0]?.id || 'exam_mahatet',
        question_ids: this.db.questions.slice(0, 5).map((q) => q.id),
        duration_minutes: 10,
        total_marks: 5,
        created_at: new Date().toISOString(),
      };
      this.db.dailyQuizzes.push(quiz);
      this.saveDatabase();
    }
    return quiz;
  }

  // PERFORMANCE & RECOMMENDATIONS
  getPerformanceSummary(userId: string): PerformanceSummary {
    const userAttempts = this.db.attempts.filter(
      (a) => a.user_id === userId && a.status === 'completed'
    );

    let totalQs = 0;
    let totalCorrect = 0;
    let totalWrong = 0;
    let totalTime = 0;
    let bestScore = 0;
    let sumScore = 0;

    const subjectMap: Record<
      string,
      { subject_name: string; total: number; correct: number; accuracy: number }
    > = {};
    const topicMap: Record<string, { topic_name: string; total: number; correct: number }> = {};

    userAttempts.forEach((attempt) => {
      totalQs += attempt.correct_count + attempt.wrong_count + attempt.skipped_count;
      totalCorrect += attempt.correct_count;
      totalWrong += attempt.wrong_count;
      totalTime += attempt.time_taken_seconds || 0;
      sumScore += attempt.percentage || 0;
      if ((attempt.score || 0) > bestScore) bestScore = attempt.score;

      if (attempt.answers) {
        Object.entries(attempt.answers).forEach(([qId, ans]) => {
          const q = this.getQuestionById(qId);
          if (q) {
            const sub = this.db.subjects.find((s) => s.id === q.subject_id);
            const subName = sub ? sub.name : 'General';
            if (!subjectMap[q.subject_id]) {
              subjectMap[q.subject_id] = {
                subject_name: subName,
                total: 0,
                correct: 0,
                accuracy: 0,
              };
            }
            subjectMap[q.subject_id].total += 1;
            if (ans.is_correct) subjectMap[q.subject_id].correct += 1;

            const top = this.db.topics.find((t) => t.id === q.topic_id);
            const topName = top ? top.name : 'General Topic';
            if (!topicMap[q.topic_id]) {
              topicMap[q.topic_id] = { topic_name: topName, total: 0, correct: 0 };
            }
            topicMap[q.topic_id].total += 1;
            if (ans.is_correct) topicMap[q.topic_id].correct += 1;
          }
        });
      }
    });

    Object.keys(subjectMap).forEach((sId) => {
      const item = subjectMap[sId];
      item.accuracy = item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0;
    });

    const weakTopics: { topic_id: string; topic_name: string; accuracy: number }[] = [];
    const strongTopics: { topic_id: string; topic_name: string; accuracy: number }[] = [];

    Object.entries(topicMap).forEach(([tId, val]) => {
      const acc = val.total > 0 ? Math.round((val.correct / val.total) * 100) : 0;
      if (acc < 60) {
        weakTopics.push({ topic_id: tId, topic_name: val.topic_name, accuracy: acc });
      } else if (acc >= 75) {
        strongTopics.push({ topic_id: tId, topic_name: val.topic_name, accuracy: acc });
      }
    });

    const avgAccuracy =
      totalQs > 0 ? Math.round((totalCorrect / (totalCorrect + totalWrong || 1)) * 100) : 0;
    const avgScore =
      userAttempts.length > 0 ? Math.round(sumScore / userAttempts.length) : 0;

    const recommendations: string[] = [];
    if (avgAccuracy < 50) {
      recommendations.push(
        'Your overall accuracy is below 50%. Take practice mode tests with instant explanations before timed exams.'
      );
    } else if (avgAccuracy >= 80) {
      recommendations.push(
        'Great accuracy! Try higher difficulty full-length mock tests to boost speed.'
      );
    }

    if (weakTopics.length > 0) {
      recommendations.push(
        `Focus area identified: Practice questions in "${weakTopics[0].topic_name}" to clear weak concepts.`
      );
    } else {
      recommendations.push('Keep up your daily quiz streak to retain problem-solving speed!');
    }

    return {
      total_questions_attempted: totalQs,
      total_correct: totalCorrect,
      total_wrong: totalWrong,
      total_tests_taken: userAttempts.length,
      average_score: avgScore,
      average_accuracy: avgAccuracy,
      best_score: bestScore,
      current_streak: 5,
      longest_streak: 12,
      total_time_spent_seconds: totalTime,
      subject_stats: subjectMap,
      weak_topics: weakTopics,
      strong_topics: strongTopics,
      recommendations,
    };
  }

  // AI QUESTION GENERATOR (using Gemini @google/genai)
  async generateAIQuestions(params: AIQuestionGenParams): Promise<Question[]> {
    const apiKey =
      (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY) ||
      (import.meta as any).env?.VITE_GEMINI_API_KEY ||
      (import.meta as any).env?.GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not set');
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const exam = this.getExamById(params.exam_id);
    const subject = this.db.subjects.find((s) => s.id === params.subject_id);
    const topic = this.db.topics.find((t) => t.id === params.topic_id);

    const promptText = `Generate ${params.count || 5} competitive exam multiple-choice questions (MCQs) for:
Exam: ${exam?.name || 'MAHATET'}
Subject: ${subject?.name || 'Child Development & Pedagogy'}
Topic: ${topic?.name || 'General Topic'}
Difficulty: ${params.difficulty || 'medium'}
Primary Language: ${params.language || 'en'}
Custom Guidance: ${params.custom_instructions || 'Ensure options are distinct and provide a clear pedagogical explanation.'}

Return JSON with an array of objects matching this schema:
[
  {
    "question_text": "string",
    "option_a": "string",
    "option_b": "string",
    "option_c": "string",
    "option_d": "string",
    "correct_answer": "a" | "b" | "c" | "d",
    "explanation": "string",
    "short_explanation": "string",
    "trick": "string",
    "mr_translation": {
      "question_text": "string in Marathi",
      "option_a": "string in Marathi",
      "option_b": "string in Marathi",
      "option_c": "string in Marathi",
      "option_d": "string in Marathi",
      "explanation": "string in Marathi"
    }
  }
]`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: promptText,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question_text: { type: Type.STRING },
              option_a: { type: Type.STRING },
              option_b: { type: Type.STRING },
              option_c: { type: Type.STRING },
              option_d: { type: Type.STRING },
              correct_answer: { type: Type.STRING },
              explanation: { type: Type.STRING },
              short_explanation: { type: Type.STRING },
              trick: { type: Type.STRING },
              mr_translation: {
                type: Type.OBJECT,
                properties: {
                  question_text: { type: Type.STRING },
                  option_a: { type: Type.STRING },
                  option_b: { type: Type.STRING },
                  option_c: { type: Type.STRING },
                  option_d: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                },
              },
            },
            required: [
              'question_text',
              'option_a',
              'option_b',
              'option_c',
              'option_d',
              'correct_answer',
              'explanation',
            ],
          },
        },
      },
    });

    const jsonStr = response.text || '[]';
    const parsed = JSON.parse(jsonStr);

    const generatedQuestions: Question[] = [];
    const now = new Date().toISOString();

    for (const item of parsed) {
      const q: Question = {
        id: `q_ai_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        question_text: item.question_text,
        question_type: params.question_type || 'mcq',
        exam_id: params.exam_id,
        paper_id: params.paper_id || '',
        subject_id: params.subject_id,
        topic_id: params.topic_id,
        option_a: item.option_a,
        option_b: item.option_b,
        option_c: item.option_c,
        option_d: item.option_d,
        correct_answer: (item.correct_answer || 'a').toLowerCase().trim().charAt(0),
        explanation: item.explanation || '',
        short_explanation: item.short_explanation || '',
        trick: item.trick || '',
        difficulty: params.difficulty || 'medium',
        language: params.language || 'en',
        status: 'review', // AI questions go to AI Review Queue! Never published auto.
        is_ai_generated: true,
        ai_generation_status: 'pending_review',
        created_at: now,
        updated_at: now,
        translations: item.mr_translation
          ? {
              mr: {
                language: 'mr',
                question_text: item.mr_translation.question_text || '',
                option_a: item.mr_translation.option_a || '',
                option_b: item.mr_translation.option_b || '',
                option_c: item.mr_translation.option_c || '',
                option_d: item.mr_translation.option_d || '',
                explanation: item.mr_translation.explanation || '',
              },
            }
          : undefined,
      };

      this.db.questions.push(q);
      generatedQuestions.push(q);
    }

    this.saveDatabase();
    return generatedQuestions;
  }

  // EXPLAIN QUESTION AI TUTOR
  async explainQuestionAI(
    questionId: string,
    userSelectedAnswer?: string
  ): Promise<string> {
    const q = this.getQuestionById(questionId);
    if (!q) throw new Error('Question not found');

    const apiKey =
      (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY) ||
      (import.meta as any).env?.VITE_GEMINI_API_KEY ||
      (import.meta as any).env?.GEMINI_API_KEY;

    if (!apiKey) {
      return q.explanation || 'Detailed explanation not available.';
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: { 'User-Agent': 'aistudio-build' },
      },
    });

    const prompt = `As a expert exam tutor for ${q.exam_id}, explain this question simply to a student:
Question: ${q.question_text}
Option A: ${q.option_a}
Option B: ${q.option_b}
Option C: ${q.option_c}
Option D: ${q.option_d}
Correct Answer: Option ${q.correct_answer.toUpperCase()}
Student Selected Answer: ${userSelectedAnswer ? `Option ${userSelectedAnswer.toUpperCase()}` : 'None'}

Provide:
1. Why the correct answer is right.
2. If student chose wrong option, why that option is incorrect.
3. A quick memory trick or shortcut rule to remember this concept.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
    });

    return response.text || q.explanation || 'No explanation generated.';
  }

  // ADMIN DUMP / RESTORE
  getBackupDump(): DatabaseSchema {
    return this.db;
  }

  restoreBackupDump(newDb: DatabaseSchema) {
    this.db = newDb;
    this.saveDatabase();
  }
}

export const dbStore = new DatabaseStore();
