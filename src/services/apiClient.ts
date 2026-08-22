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
  PerformanceSummary,
  AIQuestionGenParams,
} from '../types';

class ApiClient {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const res = await fetch(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`API Error ${res.status}: ${errText}`);
    }

    return res.json();
  }

  // EXAMS
  async getExams(): Promise<Exam[]> {
    return this.request<Exam[]>('/api/exams');
  }

  async saveExam(exam: Partial<Exam>): Promise<Exam> {
    return this.request<Exam>('/api/exams', {
      method: 'POST',
      body: JSON.stringify(exam),
    });
  }

  async deleteExam(id: string): Promise<{ success: boolean }> {
    return this.request<{ success: boolean }>(`/api/exams/${id}`, {
      method: 'DELETE',
    });
  }

  // PAPERS
  async getPapers(examId?: string): Promise<ExamPaper[]> {
    const url = examId ? `/api/papers?exam_id=${examId}` : '/api/papers';
    return this.request<ExamPaper[]>(url);
  }

  async savePaper(paper: Partial<ExamPaper>): Promise<ExamPaper> {
    return this.request<ExamPaper>('/api/papers', {
      method: 'POST',
      body: JSON.stringify(paper),
    });
  }

  // SUBJECTS
  async getSubjects(examId?: string): Promise<Subject[]> {
    const url = examId ? `/api/subjects?exam_id=${examId}` : '/api/subjects';
    return this.request<Subject[]>(url);
  }

  async saveSubject(subject: Partial<Subject>): Promise<Subject> {
    return this.request<Subject>('/api/subjects', {
      method: 'POST',
      body: JSON.stringify(subject),
    });
  }

  // TOPICS
  async getTopics(subjectId?: string): Promise<Topic[]> {
    const url = subjectId ? `/api/topics?subject_id=${subjectId}` : '/api/topics';
    return this.request<Topic[]>(url);
  }

  async saveTopic(topic: Partial<Topic>): Promise<Topic> {
    return this.request<Topic>('/api/topics', {
      method: 'POST',
      body: JSON.stringify(topic),
    });
  }

  // QUESTIONS
  async getQuestions(params?: {
    exam_id?: string;
    paper_id?: string;
    subject_id?: string;
    topic_id?: string;
    difficulty?: string;
    status?: string;
    search?: string;
    limit?: number;
  }): Promise<Question[]> {
    const query = new URLSearchParams();
    if (params) {
      if (params.exam_id) query.append('exam_id', params.exam_id);
      if (params.paper_id) query.append('paper_id', params.paper_id);
      if (params.subject_id) query.append('subject_id', params.subject_id);
      if (params.topic_id) query.append('topic_id', params.topic_id);
      if (params.difficulty) query.append('difficulty', params.difficulty);
      if (params.status) query.append('status', params.status);
      if (params.search) query.append('search', params.search);
      if (params.limit) query.append('limit', params.limit.toString());
    }
    const queryString = query.toString();
    const url = queryString ? `/api/questions?${queryString}` : '/api/questions';
    return this.request<Question[]>(url);
  }

  async getQuestionById(id: string): Promise<Question> {
    return this.request<Question>(`/api/questions/${id}`);
  }

  async saveQuestion(q: Partial<Question>): Promise<Question> {
    return this.request<Question>('/api/questions', {
      method: 'POST',
      body: JSON.stringify(q),
    });
  }

  async deleteQuestion(id: string): Promise<{ success: boolean }> {
    return this.request<{ success: boolean }>(`/api/questions/${id}`, {
      method: 'DELETE',
    });
  }

  async importQuestions(questions: any[]): Promise<{
    success: boolean;
    imported_count: number;
    errors_count: number;
    errors: any[];
  }> {
    return this.request('/api/questions/import', {
      method: 'POST',
      body: JSON.stringify({ questions }),
    });
  }

  async generateAIQuestions(params: AIQuestionGenParams): Promise<{
    success: boolean;
    count: number;
    questions: Question[];
  }> {
    return this.request('/api/ai/generate-questions', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  async explainQuestion(
    questionId: string,
    userSelectedAnswer?: string
  ): Promise<{ explanation: string }> {
    return this.request('/api/ai/explain-question', {
      method: 'POST',
      body: JSON.stringify({
        question_id: questionId,
        user_selected_answer: userSelectedAnswer,
      }),
    });
  }

  // TESTS
  async getTests(examId?: string): Promise<Test[]> {
    const url = examId ? `/api/tests?exam_id=${examId}` : '/api/tests';
    return this.request<Test[]>(url);
  }

  async getTestById(id: string): Promise<Test> {
    return this.request<Test>(`/api/tests/${id}`);
  }

  async saveTest(test: Partial<Test>): Promise<Test> {
    return this.request<Test>('/api/tests', {
      method: 'POST',
      body: JSON.stringify(test),
    });
  }

  // TEST SERIES
  async getTestSeries(examId?: string): Promise<TestSeries[]> {
    const url = examId ? `/api/test-series?exam_id=${examId}` : '/api/test-series';
    return this.request<TestSeries[]>(url);
  }

  async saveTestSeries(series: Partial<TestSeries>): Promise<TestSeries> {
    return this.request<TestSeries>('/api/test-series', {
      method: 'POST',
      body: JSON.stringify(series),
    });
  }

  // ATTEMPTS
  async submitAttempt(attempt: TestAttempt): Promise<TestAttempt> {
    return this.request<TestAttempt>('/api/attempts', {
      method: 'POST',
      body: JSON.stringify(attempt),
    });
  }

  async getAttempts(userId = 'user_student_1'): Promise<TestAttempt[]> {
    return this.request<TestAttempt[]>(`/api/attempts?user_id=${userId}`);
  }

  // BOOKMARKS
  async getBookmarks(userId = 'user_student_1'): Promise<BookmarkItem[]> {
    return this.request<BookmarkItem[]>(`/api/bookmarks?user_id=${userId}`);
  }

  async toggleBookmark(
    questionId: string,
    userId = 'user_student_1'
  ): Promise<{ isBookmarked: boolean }> {
    return this.request<{ isBookmarked: boolean }>('/api/bookmarks/toggle', {
      method: 'POST',
      body: JSON.stringify({ user_id: userId, question_id: questionId }),
    });
  }

  // WRONG QUESTIONS
  async getWrongQuestions(userId = 'user_student_1'): Promise<WrongQuestionItem[]> {
    return this.request<WrongQuestionItem[]>(`/api/wrong-questions?user_id=${userId}`);
  }

  async removeWrongQuestion(
    questionId: string,
    userId = 'user_student_1'
  ): Promise<{ success: boolean }> {
    return this.request<{ success: boolean }>(
      `/api/wrong-questions/${questionId}?user_id=${userId}`,
      { method: 'DELETE' }
    );
  }

  // PREVIOUS PAPERS
  async getPreviousPapers(examId?: string): Promise<PreviousYearPaper[]> {
    const url = examId ? `/api/previous-papers?exam_id=${examId}` : '/api/previous-papers';
    return this.request<PreviousYearPaper[]>(url);
  }

  async savePreviousPaper(paper: Partial<PreviousYearPaper>): Promise<PreviousYearPaper> {
    return this.request<PreviousYearPaper>('/api/previous-papers', {
      method: 'POST',
      body: JSON.stringify(paper),
    });
  }

  // CURRENT AFFAIRS
  async getCurrentAffairs(): Promise<CurrentAffair[]> {
    return this.request<CurrentAffair[]>('/api/current-affairs');
  }

  async saveCurrentAffair(ca: Partial<CurrentAffair>): Promise<CurrentAffair> {
    return this.request<CurrentAffair>('/api/current-affairs', {
      method: 'POST',
      body: JSON.stringify(ca),
    });
  }

  // STUDY MATERIAL
  async getStudyMaterials(subjectId?: string): Promise<StudyMaterial[]> {
    const url = subjectId ? `/api/study-material?subject_id=${subjectId}` : '/api/study-material';
    return this.request<StudyMaterial[]>(url);
  }

  async saveStudyMaterial(sm: Partial<StudyMaterial>): Promise<StudyMaterial> {
    return this.request<StudyMaterial>('/api/study-material', {
      method: 'POST',
      body: JSON.stringify(sm),
    });
  }

  // DAILY QUIZ
  async getTodayDailyQuiz(): Promise<DailyQuiz> {
    return this.request<DailyQuiz>('/api/daily-quiz');
  }

  // PERFORMANCE
  async getPerformance(userId = 'user_student_1'): Promise<PerformanceSummary> {
    return this.request<PerformanceSummary>(`/api/performance/${userId}`);
  }

  // ADMIN ANALYTICS & BACKUP
  async getAdminAnalytics(): Promise<any> {
    return this.request<any>('/api/admin/analytics');
  }

  async downloadBackup(): Promise<any> {
    return this.request<any>('/api/admin/backup');
  }

  async restoreBackup(data: any): Promise<{ success: boolean; message: string }> {
    return this.request<{ success: boolean; message: string }>('/api/admin/restore', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
}

export const apiClient = new ApiClient();
