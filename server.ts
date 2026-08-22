import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { dbStore } from './src/services/dbStore';
import {
  AIQuestionGenParams,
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
  TestAttempt,
} from './src/types';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // --- API ROUTES ---

  // Health check
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Exams
  app.get('/api/exams', (req: Request, res: Response) => {
    res.json(dbStore.getExams());
  });

  app.post('/api/exams', (req: Request, res: Response) => {
    const exam = dbStore.saveExam(req.body);
    res.json(exam);
  });

  app.delete('/api/exams/:id', (req: Request, res: Response) => {
    const deleted = dbStore.deleteExam(req.params.id);
    res.json({ success: deleted });
  });

  // Papers
  app.get('/api/papers', (req: Request, res: Response) => {
    const { exam_id } = req.query;
    res.json(dbStore.getPapers(exam_id as string));
  });

  app.post('/api/papers', (req: Request, res: Response) => {
    const paper = dbStore.savePaper(req.body);
    res.json(paper);
  });

  // Subjects
  app.get('/api/subjects', (req: Request, res: Response) => {
    const { exam_id } = req.query;
    res.json(dbStore.getSubjects(exam_id as string));
  });

  app.post('/api/subjects', (req: Request, res: Response) => {
    const subject = dbStore.saveSubject(req.body);
    res.json(subject);
  });

  // Topics
  app.get('/api/topics', (req: Request, res: Response) => {
    const { subject_id } = req.query;
    res.json(dbStore.getTopics(subject_id as string));
  });

  app.post('/api/topics', (req: Request, res: Response) => {
    const topic = dbStore.saveTopic(req.body);
    res.json(topic);
  });

  // Questions
  app.get('/api/questions', (req: Request, res: Response) => {
    const {
      exam_id,
      paper_id,
      subject_id,
      topic_id,
      difficulty,
      status,
      search,
      limit,
    } = req.query;

    const list = dbStore.getQuestions({
      exam_id: exam_id as string,
      paper_id: paper_id as string,
      subject_id: subject_id as string,
      topic_id: topic_id as string,
      difficulty: difficulty as string,
      status: status as string,
      search: search as string,
      limit: limit ? parseInt(limit as string, 10) : undefined,
    });
    res.json(list);
  });

  app.get('/api/questions/:id', (req: Request, res: Response) => {
    const q = dbStore.getQuestionById(req.params.id);
    if (!q) return res.status(404).json({ error: 'Question not found' });
    res.json(q);
  });

  app.post('/api/questions', (req: Request, res: Response) => {
    const q = dbStore.saveQuestion(req.body);
    res.json(q);
  });

  app.delete('/api/questions/:id', (req: Request, res: Response) => {
    const deleted = dbStore.deleteQuestion(req.params.id);
    res.json({ success: deleted });
  });

  // Questions Bulk CSV/JSON Import
  app.post('/api/questions/import', (req: Request, res: Response) => {
    const { questions } = req.body;
    if (!Array.isArray(questions)) {
      return res.status(400).json({ error: 'Invalid question list array' });
    }

    const imported: Question[] = [];
    const errors: { line: number; message: string }[] = [];

    questions.forEach((qItem: any, index: number) => {
      if (!qItem.question_text || !qItem.option_a || !qItem.option_b || !qItem.correct_answer) {
        errors.push({
          line: index + 1,
          message: 'Missing required fields (question_text, option_a, option_b, or correct_answer)',
        });
        return;
      }

      const q = dbStore.saveQuestion({
        ...qItem,
        status: qItem.status || 'published',
      });
      imported.push(q);
    });

    res.json({
      success: true,
      imported_count: imported.length,
      errors_count: errors.length,
      errors,
    });
  });

  // AI Question Generation (Gemini 3.6 Flash via @google/genai)
  app.post('/api/ai/generate-questions', async (req: Request, res: Response) => {
    try {
      const params: AIQuestionGenParams = req.body;
      const questions = await dbStore.generateAIQuestions(params);
      res.json({ success: true, count: questions.length, questions });
    } catch (err: any) {
      console.error('AI Generation Error:', err);
      res.status(500).json({ error: err.message || 'Failed to generate questions' });
    }
  });

  // AI Explain Question (AI Tutor)
  app.post('/api/ai/explain-question', async (req: Request, res: Response) => {
    try {
      const { question_id, user_selected_answer } = req.body;
      const explanation = await dbStore.explainQuestionAI(question_id, user_selected_answer);
      res.json({ explanation });
    } catch (err: any) {
      res.status(500).json({ error: err.message || 'Failed to generate explanation' });
    }
  });

  // Tests
  app.get('/api/tests', (req: Request, res: Response) => {
    const { exam_id } = req.query;
    res.json(dbStore.getTests(exam_id as string));
  });

  app.get('/api/tests/:id', (req: Request, res: Response) => {
    const t = dbStore.getTestById(req.params.id);
    if (!t) return res.status(404).json({ error: 'Test not found' });
    res.json(t);
  });

  app.post('/api/tests', (req: Request, res: Response) => {
    const t = dbStore.saveTest(req.body);
    res.json(t);
  });

  // Test Series
  app.get('/api/test-series', (req: Request, res: Response) => {
    const { exam_id } = req.query;
    res.json(dbStore.getTestSeries(exam_id as string));
  });

  app.post('/api/test-series', (req: Request, res: Response) => {
    const ts = dbStore.saveTestSeries(req.body);
    res.json(ts);
  });

  // Attempt Submission
  app.post('/api/attempts', (req: Request, res: Response) => {
    const attemptData: TestAttempt = req.body;
    const saved = dbStore.saveAttempt(attemptData);
    res.json(saved);
  });

  app.get('/api/attempts', (req: Request, res: Response) => {
    const { user_id } = req.query;
    res.json(dbStore.getAttempts((user_id as string) || 'user_student_1'));
  });

  // Bookmarks
  app.get('/api/bookmarks', (req: Request, res: Response) => {
    const userId = (req.query.user_id as string) || 'user_student_1';
    res.json(dbStore.getBookmarks(userId));
  });

  app.post('/api/bookmarks/toggle', (req: Request, res: Response) => {
    const { user_id, question_id } = req.body;
    const result = dbStore.toggleBookmark(user_id || 'user_student_1', question_id);
    res.json(result);
  });

  // Wrong Questions
  app.get('/api/wrong-questions', (req: Request, res: Response) => {
    const userId = (req.query.user_id as string) || 'user_student_1';
    res.json(dbStore.getWrongQuestions(userId));
  });

  app.delete('/api/wrong-questions/:questionId', (req: Request, res: Response) => {
    const userId = (req.query.user_id as string) || 'user_student_1';
    const removed = dbStore.removeWrongQuestion(userId, req.params.questionId);
    res.json({ success: removed });
  });

  // Previous Year Papers
  app.get('/api/previous-papers', (req: Request, res: Response) => {
    const { exam_id } = req.query;
    res.json(dbStore.getPreviousPapers(exam_id as string));
  });

  app.post('/api/previous-papers', (req: Request, res: Response) => {
    const paper = dbStore.savePreviousPaper(req.body);
    res.json(paper);
  });

  // Current Affairs
  app.get('/api/current-affairs', (req: Request, res: Response) => {
    res.json(dbStore.getCurrentAffairs());
  });

  app.post('/api/current-affairs', (req: Request, res: Response) => {
    const ca = dbStore.saveCurrentAffair(req.body);
    res.json(ca);
  });

  // Study Materials
  app.get('/api/study-material', (req: Request, res: Response) => {
    const { subject_id } = req.query;
    res.json(dbStore.getStudyMaterials(subject_id as string));
  });

  app.post('/api/study-material', (req: Request, res: Response) => {
    const sm = dbStore.saveStudyMaterial(req.body);
    res.json(sm);
  });

  // Daily Quiz
  app.get('/api/daily-quiz', (req: Request, res: Response) => {
    res.json(dbStore.getTodayDailyQuiz());
  });

  // Performance Summary
  app.get('/api/performance/:userId', (req: Request, res: Response) => {
    res.json(dbStore.getPerformanceSummary(req.params.userId));
  });

  // Admin Analytics & Backup
  app.get('/api/admin/analytics', (req: Request, res: Response) => {
    const questions = dbStore.getQuestions();
    const attempts = dbStore.getAttempts('user_student_1');
    const exams = dbStore.getExams();
    const tests = dbStore.getTests();

    res.json({
      total_questions: questions.length,
      published_questions: questions.filter((q) => q.status === 'published').length,
      pending_review_questions: questions.filter((q) => q.status === 'review').length,
      total_exams: exams.length,
      total_tests: tests.length,
      total_attempts: attempts.length,
      active_students: 128,
    });
  });

  app.get('/api/admin/backup', (req: Request, res: Response) => {
    res.json(dbStore.getBackupDump());
  });

  app.post('/api/admin/restore', (req: Request, res: Response) => {
    dbStore.restoreBackupDump(req.body);
    res.json({ success: true, message: 'Database restored successfully' });
  });

  // --- VITE MIDDLEWARE FOR SERVING FRONTEND ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
