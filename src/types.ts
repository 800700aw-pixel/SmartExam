export type UserRole = 'student' | 'admin';

export type LanguageCode = 'en' | 'mr' | 'hi' | 'ur';

export type QuestionType =
  | 'mcq'
  | 'true_false'
  | 'numerical'
  | 'assertion_reason'
  | 'match_following'
  | 'fill_blank';

export type QuestionDifficulty = 'easy' | 'medium' | 'hard';

export type QuestionStatus =
  | 'draft'
  | 'review'
  | 'approved'
  | 'published'
  | 'rejected'
  | 'archived';

export interface User {
  id: string;
  name: string;
  email: string;
  mobile?: string;
  role: UserRole;
  profile_image?: string;
  preferred_language: LanguageCode;
  target_exam_id?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  streak_count?: number;
  last_active_date?: string;
  xp_points?: number;
  level?: number;
  badges?: string[];
}

export interface Exam {
  id: string;
  name: string;
  short_name: string;
  description: string;
  logo?: string;
  category: string; // e.g. 'Teaching', 'State PSC', 'Central SSC', 'Banking'
  exam_type: string;
  language: LanguageCode[];
  is_active: boolean;
  display_order: number;
  eligibility?: string;
  pattern_summary?: string;
  syllabus_overview?: string;
  created_at: string;
  updated_at: string;
}

export interface ExamPaper {
  id: string;
  exam_id: string;
  name: string;
  description: string;
  duration_minutes: number;
  total_marks: number;
  negative_marking: number; // e.g. 0.25
  is_active: boolean;
}

export interface Subject {
  id: string;
  exam_id: string;
  name: string;
  description?: string;
  icon?: string;
  display_order: number;
  is_active: boolean;
}

export interface Topic {
  id: string;
  subject_id: string;
  name: string;
  description?: string;
  parent_topic_id?: string | null;
  display_order: number;
  is_active: boolean;
}

export interface QuestionTranslation {
  language: LanguageCode;
  question_text: string;
  option_a?: string;
  option_b?: string;
  option_c?: string;
  option_d?: string;
  explanation?: string;
}

export interface Question {
  id: string;
  question_text: string;
  question_type: QuestionType;
  exam_id: string;
  paper_id?: string;
  subject_id: string;
  topic_id: string;
  subtopic_id?: string;

  option_a: string;
  option_b: string;
  option_c?: string;
  option_d?: string;

  correct_answer: 'a' | 'b' | 'c' | 'd' | string;

  explanation?: string;
  short_explanation?: string;
  solution_steps?: string[];
  trick?: string;

  difficulty: QuestionDifficulty;
  language?: LanguageCode;
  translations?: Partial<Record<LanguageCode, QuestionTranslation>>;

  marks?: number;
  negative_marks?: number;

  source?: string;
  source_year?: number;
  tags?: string[];
  image_url?: string;

  is_ai_generated?: boolean;
  ai_generation_status?: string;
  status: QuestionStatus;

  created_by?: string;
  created_at?: string;
  updated_at?: string;
}

export type PracticeMode =
  | 'practice'
  | 'exam'
  | 'random'
  | 'weak_area'
  | 'revision';

export type QuestionSelectionType = 'fixed' | 'random' | 'hybrid';

export interface Test {
  id: string;
  title: string;
  exam_id: string;
  paper_id?: string;
  description: string;
  duration_minutes: number;
  total_questions: number;
  marks_per_question: number;
  negative_marks: number;
  passing_marks: number;
  instructions?: string;
  question_selection_type: QuestionSelectionType;
  question_ids?: string[];
  subject_ids?: string[];
  topic_ids?: string[];
  status: 'draft' | 'published' | 'scheduled' | 'archived';
  publish_date?: string;
  created_at: string;
  updated_at: string;
}

export interface TestSeries {
  id: string;
  name: string;
  description: string;
  exam_id: string;
  paper_id?: string;
  thumbnail?: string;
  total_tests: number;
  is_free: boolean;
  price?: number;
  status: 'draft' | 'published';
  tests?: TestSeriesItem[];
  created_at: string;
}

export interface TestSeriesItem {
  id: string;
  series_id: string;
  test_id: string;
  test_title?: string;
  sequence_number: number;
  release_type: 'immediate' | 'scheduled' | 'manual';
  release_date?: string;
  is_locked: boolean;
}

export interface AttemptAnswer {
  question_id: string;
  selected_answer?: string;
  correct_answer: string;
  is_correct: boolean;
  is_marked: boolean;
  time_spent: number; // in seconds
  answered_at?: string;
}

export interface TestAttempt {
  id: string;
  user_id: string;
  test_id?: string;
  test_title?: string;
  exam_id?: string;
  started_at: string;
  submitted_at?: string;
  time_taken_seconds: number;
  score: number;
  max_score: number;
  percentage: number;
  correct_count: number;
  wrong_count: number;
  skipped_count: number;
  accuracy: number;
  status: 'in_progress' | 'completed' | 'abandoned';
  answers: Record<string, AttemptAnswer>; // question_id -> AttemptAnswer
}

export interface WrongQuestionItem {
  id: string;
  user_id: string;
  question_id: string;
  attempt_id?: string;
  created_at: string;
  question?: Question;
}

export interface BookmarkItem {
  id: string;
  user_id: string;
  question_id: string;
  created_at: string;
  question?: Question;
}

export interface PreviousYearPaper {
  id: string;
  exam_id: string;
  paper_id?: string;
  year: number;
  title: string;
  pdf_url?: string;
  answer_key_url?: string;
  duration_minutes: number;
  total_marks: number;
  online_test_id?: string;
  is_online_available: boolean;
  status: 'published' | 'draft';
  created_at: string;
}

export interface DailyQuiz {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  exam_id?: string;
  question_ids: string[];
  duration_minutes: number;
  total_marks: number;
  created_at: string;
}

export interface CurrentAffair {
  id: string;
  title: string;
  description: string;
  content?: string;
  category:
    | 'National'
    | 'International'
    | 'Maharashtra'
    | 'Sports'
    | 'Science'
    | 'Technology'
    | 'Economy'
    | 'Awards'
    | 'Appointments'
    | 'Government Schemes'
    | 'Important Days';
  date: string;
  source?: string;
  source_url?: string;
  image?: string;
  language: LanguageCode;
  tags?: string[];
  related_question_ids?: string[];
  status: 'draft' | 'published';
  created_at: string;
}

export type StudyMaterialType =
  | 'pdf'
  | 'notes'
  | 'formula'
  | 'short_trick'
  | 'video'
  | 'image'
  | 'article';

export interface StudyMaterial {
  id: string;
  title: string;
  description: string;
  content?: string;
  exam_id: string;
  subject_id: string;
  topic_id?: string;
  type: StudyMaterialType;
  material_type?: string;
  file_type?: string;
  file_url?: string;
  content_body?: string; // HTML or Markdown for formulas / notes
  thumbnail?: string;
  language: LanguageCode;
  is_free: boolean;
  status: 'published' | 'draft';
  created_at: string;
}

export interface AIQuestionGenParams {
  exam_id: string;
  paper_id?: string;
  subject_id: string;
  topic_id: string;
  difficulty: QuestionDifficulty;
  question_type: QuestionType;
  language: LanguageCode;
  count: number;
  custom_instructions?: string;
}

export interface PerformanceSummary {
  total_questions_attempted: number;
  total_correct: number;
  total_wrong: number;
  total_tests_taken: number;
  average_score: number;
  average_accuracy: number;
  best_score: number;
  current_streak: number;
  longest_streak: number;
  total_time_spent_seconds: number;
  subject_stats: Record<
    string,
    {
      subject_name: string;
      total: number;
      correct: number;
      accuracy: number;
    }
  >;
  weak_topics: { topic_id: string; topic_name: string; accuracy: number }[];
  strong_topics: { topic_id: string; topic_name: string; accuracy: number }[];
  recommendations: string[];
}
