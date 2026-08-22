import { Question, Test, Exam } from '../types';
import { ALL_SHI_PART1_QUESTIONS } from '../data/shiQuestionsIndex';
import { SHI_SCENARIO_QUESTIONS } from '../data/shiScenarioQuestions';
import { SHI_SCENARIO_QUESTIONS_BATCH2 } from '../data/shiScenarioQuestionsBatch2';

export interface CBTSectionInfo {
  id: 'section_a' | 'section_b';
  title: string;
  shortTitle: string;
  type: 'fact' | 'scenario';
  questionCount: number;
  marksPerQuestion: number;
  negativeMarksPerQuestion: number;
  totalSectionMarks: number;
  startIndex: number;
  endIndex: number;
}

export interface GeneratedCBTExam {
  id: string;
  test: Test;
  questions: Question[];
  sections: [CBTSectionInfo, CBTSectionInfo];
  totalMarks: number;
  totalQuestions: number;
  durationMinutes: number;
  generatedAt: string;
}

const UNLOCK_STORAGE_KEY = 'parikshaprep_shi_test_unlocked_v1';
const ACCESS_KEYS_STORAGE_KEY = 'parikshaprep_shi_access_keys_v1';
const SETTINGS_STORAGE_KEY = 'parikshaprep_shi_paid_settings_v1';

const DEFAULT_MASTER_CODES = [
  'SHI2027',
  'HAJ2027',
  'VIP170',
  'PASS170',
  'OFFICIAL170',
  'SHI-CBT-170',
  'HAJ-CBT-2027',
  '800700AW',
];

export interface PaidTestSettings {
  isPaidModeEnabled: boolean;
  priceINR: number;
  originalPriceINR: number;
  upiId: string;
  upiName: string;
  supportPhone: string;
  supportWhatsapp: string;
}

export const DEFAULT_PAID_SETTINGS: PaidTestSettings = {
  isPaidModeEnabled: true,
  priceINR: 10,
  originalPriceINR: 100,
  upiId: '8237270417@ybl',
  upiName: 'SmartExam State Haj Inspector CBT',
  supportPhone: '+918007002188',
  supportWhatsapp: '+918007002188',
};

// Fisher-Yates shuffle
function shuffleArray<T>(arr: T[]): T[] {
  const array = [...arr];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

/**
 * Generates an official 170-Marks SHI CBT Test matching Circular No. 07 Annexure-III
 * Section A: 35 Fact-based questions (+2 marks each, No negative marking = 70 marks)
 * Section B: 25 Situation/Scenario questions (+4 marks each, No negative marking = 100 marks)
 * Total: 60 questions, 170 marks, 120 minutes | No Negative Marking
 */
export function generateOfficialSHICBTTest(): GeneratedCBTExam {
  // 1. Separate Scenario vs Fact pool
  const allScenarios = [
    ...SHI_SCENARIO_QUESTIONS,
    ...SHI_SCENARIO_QUESTIONS_BATCH2,
  ];

  const scenarioMap = new Map<string, Question>();
  allScenarios.forEach((q) => scenarioMap.set(q.id, q));

  // Find any other scenario tagged questions in the all list
  ALL_SHI_PART1_QUESTIONS.forEach((q) => {
    if (
      q.id.startsWith('q_shi_sc_') ||
      q.subject_id === 'sub_shi_b8' ||
      q.topic_id === 'topic_shi_crisis_scenarios' ||
      q.topic_id === 'topic_shi_case_studies' ||
      q.question_text.toLowerCase().includes('case scenario') ||
      q.question_text.includes('केस सिनेरियो') ||
      q.question_text.includes('کیس سنیریو')
    ) {
      scenarioMap.set(q.id, q);
    }
  });

  const scenarioPool = Array.from(scenarioMap.values());
  const factPool = ALL_SHI_PART1_QUESTIONS.filter((q) => !scenarioMap.has(q.id));

  // 2. Randomly select 35 Fact questions (No negative marking)
  const shuffledFacts = shuffleArray(factPool);
  const selectedFacts = shuffledFacts.slice(0, 35).map((q) => ({
    ...q,
    marks: 2,
    negative_marks: 0,
    paper_id: 'paper_shi_cbt_1',
  }));

  // 3. Randomly select 25 Scenario questions (No negative marking)
  const shuffledScenarios = shuffleArray(scenarioPool);
  const selectedScenarios = shuffledScenarios.slice(0, 25).map((q) => ({
    ...q,
    marks: 4,
    negative_marks: 0,
    paper_id: 'paper_shi_cbt_1',
  }));

  // Combine: 35 Facts first (0..34), then 25 Scenarios (35..59)
  const finalQuestions: Question[] = [...selectedFacts, ...selectedScenarios];

  const testObj: Test = {
    id: `test_shi_official_cbt_170`,
    title: 'State Haj Inspector (SHI) Official CBT Mock Test — 170 Marks',
    exam_id: 'exam_shi',
    paper_id: 'paper_shi_cbt_1',
    description:
      'Official Computer-Based Test formatted strictly as per Haj Committee of India Circular No. 07 (Annexure-III). Total 60 Questions | 170 Marks | 120 Minutes | No Negative Marking. Section A (35 Fact Questions @ 2 Marks each), Section B (25 Case Scenarios @ 4 Marks each).',
    duration_minutes: 120,
    total_questions: 60,
    marks_per_question: 2, // Dynamic per section
    negative_marks: 0,
    passing_marks: 85, // 50% passing threshold
    question_selection_type: 'random',
    question_ids: finalQuestions.map((q) => q.id),
    status: 'published',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    instructions:
      'Official CBT Exam Instructions:\n1. Total Duration: 120 Minutes.\n2. Total Questions: 60 (Section A: 35 Fact-based @ +2 marks; Section B: 25 Scenario-based @ +4 marks).\n3. Total Marks: 170 Marks.\n4. No Negative Marking: There is NO penalty for incorrect answers.\n5. You can switch between sections at any time during the test.\n6. Real-time question palette indicates Answered (Green), Marked for Review (Purple/Yellow), Not Answered (Red), and Not Visited (Grey).\n7. Bilingual and full Urdu (RTL) views available.',
  };

  const sectionA: CBTSectionInfo = {
    id: 'section_a',
    title: 'Section A: Fact-Based Islamic, Logistics, Health & Tech Knowledge',
    shortTitle: 'Section A: Fact-Based (35 Qs | 70 M)',
    type: 'fact',
    questionCount: 35,
    marksPerQuestion: 2,
    negativeMarksPerQuestion: 0,
    totalSectionMarks: 70,
    startIndex: 0,
    endIndex: 34,
  };

  const sectionB: CBTSectionInfo = {
    id: 'section_b',
    title: 'Section B: Situation & Case Scenario-Based Decision Making',
    shortTitle: 'Section B: Case Scenarios (25 Qs | 100 M)',
    type: 'scenario',
    questionCount: 25,
    marksPerQuestion: 4,
    negativeMarksPerQuestion: 0,
    totalSectionMarks: 100,
    startIndex: 35,
    endIndex: 59,
  };

  return {
    id: `cbt_attempt_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    test: testObj,
    questions: finalQuestions,
    sections: [sectionA, sectionB],
    totalMarks: 170,
    totalQuestions: 60,
    durationMinutes: 120,
    generatedAt: new Date().toISOString(),
  };
}

/**
 * Access Control / Paid Pass Helper Functions
 */

export function isSHITestUnlocked(userRole?: string): boolean {
  if (userRole === 'admin') return true;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = localStorage.getItem(UNLOCK_STORAGE_KEY);
      if (stored === 'true' || stored === 'unlocked') {
        return true;
      }
    }
  } catch (e) {
    console.error('Error reading unlock state', e);
  }
  return false;
}

export function unlockSHITestWithCode(code: string): { success: boolean; message: string } {
  if (!code || !code.trim()) {
    return { success: false, message: 'Please enter a valid access code.' };
  }

  const cleanCode = code.trim().toUpperCase();

  // Check master default codes
  if (DEFAULT_MASTER_CODES.includes(cleanCode)) {
    saveUnlockState(true);
    return { success: true, message: 'Congratulations! Official 170-Marks SHI CBT Test Series unlocked successfully.' };
  }

  // Check custom admin generated codes
  const customKeys = getAdminAccessKeys();
  const matchedKey = customKeys.find((k) => k.code.toUpperCase() === cleanCode && !k.isUsed);

  if (matchedKey) {
    // Mark key as used if single-use
    if (matchedKey.isSingleUse) {
      matchedKey.isUsed = true;
      matchedKey.usedAt = new Date().toISOString();
      saveAdminAccessKeys(customKeys);
    }
    saveUnlockState(true);
    return { success: true, message: 'Access Code verified! 170-Marks SHI CBT Test Series is now fully active.' };
  }

  return { success: false, message: 'Invalid or expired access code. Please check or contact admin to purchase access.' };
}

export function saveUnlockState(unlocked: boolean): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(UNLOCK_STORAGE_KEY, unlocked ? 'true' : 'false');
    }
  } catch (e) {
    console.error('Error saving unlock state', e);
  }
}

export interface AccessKeyRecord {
  id: string;
  code: string;
  notes?: string;
  createdAt: string;
  isSingleUse: boolean;
  isUsed: boolean;
  usedAt?: string;
}

export function getAdminAccessKeys(): AccessKeyRecord[] {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = localStorage.getItem(ACCESS_KEYS_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    }
  } catch {}
  return [
    {
      id: 'key_1',
      code: 'SHI2027',
      notes: 'Master Promo Code',
      createdAt: new Date().toISOString(),
      isSingleUse: false,
      isUsed: false,
    },
    {
      id: 'key_2',
      code: 'VIP170',
      notes: 'VIP Access Pass',
      createdAt: new Date().toISOString(),
      isSingleUse: false,
      isUsed: false,
    },
    {
      id: 'key_3',
      code: 'HAJ2027',
      notes: 'Official Circular Code',
      createdAt: new Date().toISOString(),
      isSingleUse: false,
      isUsed: false,
    },
  ];
}

export function saveAdminAccessKeys(keys: AccessKeyRecord[]): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(ACCESS_KEYS_STORAGE_KEY, JSON.stringify(keys));
    }
  } catch (e) {
    console.error('Error saving access keys', e);
  }
}

export function generateNewAccessKey(notes?: string, isSingleUse: boolean = true): AccessKeyRecord {
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const code = `SHI-${randomSuffix}`;
  const newKey: AccessKeyRecord = {
    id: `key_${Date.now()}`,
    code,
    notes: notes || 'Student Access Key',
    createdAt: new Date().toISOString(),
    isSingleUse,
    isUsed: false,
  };
  const keys = getAdminAccessKeys();
  keys.unshift(newKey);
  saveAdminAccessKeys(keys);
  return newKey;
}

export function getPaidSettings(): PaidTestSettings {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        // If it was previous placeholder default values, update to the requested official values
        if (parsed.upiId === 'hajpreparation@upi' || parsed.priceINR === 199 || !parsed.upiId) {
          const merged: PaidTestSettings = {
            ...DEFAULT_PAID_SETTINGS,
            ...parsed,
            priceINR: 10,
            originalPriceINR: 100,
            upiId: '8237270417@ybl',
            supportWhatsapp: '+918007002188',
            supportPhone: '+918007002188',
          };
          savePaidSettings(merged);
          return merged;
        }
        return { ...DEFAULT_PAID_SETTINGS, ...parsed };
      }
    }
  } catch {}
  return DEFAULT_PAID_SETTINGS;
}

export function savePaidSettings(settings: PaidTestSettings): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    }
  } catch (e) {
    console.error('Error saving settings', e);
  }
}
