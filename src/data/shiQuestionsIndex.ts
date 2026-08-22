import { Question } from '../types';
import { SHI_PART1_QUESTIONS } from './shiQuestions';
import { SHI_BATCH2_QUESTIONS } from './shiQuestionsBatch2';
import { SHI_BATCH3_QUESTIONS } from './shiQuestionsBatch3';
import { SHI_BATCH4_QUESTIONS } from './shiQuestionsBatch4';
import { SHI_BATCH5_QUESTIONS } from './shiQuestionsBatch5';
import { SHI_BATCH6_QUESTIONS } from './shiQuestionsBatch6';
import { SHI_SCENARIO_QUESTIONS } from './shiScenarioQuestions';
import { SHI_SCENARIO_QUESTIONS_BATCH2 } from './shiScenarioQuestionsBatch2';
import { SHI_QUESTIONS_101_135 } from './shiQuestionsBatch101_135';
import { SHI_QUESTIONS_136_170 } from './shiQuestionsBatch136_170';
import { SHI_QUESTIONS_171_200 } from './shiQuestionsBatch171_200';
import { SHI_QUESTIONS_201_235 } from './shiQuestionsBatch201_235';
import { SHI_QUESTIONS_236_270 } from './shiQuestionsBatch236_270';
import { SHI_QUESTIONS_271_300 } from './shiQuestionsBatch271_300';
import { SHI_QUESTIONS_301_350 } from './shiQuestionsBatch301_350';
import { SHI_QUESTIONS_351_400 } from './shiQuestionsBatch351_400';
import { SHI_QUESTIONS_401_450 } from './shiQuestionsBatch401_450';
import { SHI_QUESTIONS_451_500 } from './shiQuestionsBatch451_500';
import { SHI_QUESTIONS_501_550 } from './shiQuestionsBatch501_550';
import { SHI_QUESTIONS_BATCH_551_600 } from './shiQuestionsBatch551_600';
import { SHI_QUESTIONS_BATCH_601_650 } from './shiQuestionsBatch601_650';
import { SHI_QUESTIONS_BATCH_651_700 } from './shiQuestionsBatch651_700';
import { SHI_QUESTIONS_BATCH_701_759 } from './shiQuestionsBatch701_759';

const rawQuestionsList: Question[] = [
  ...SHI_PART1_QUESTIONS,
  ...SHI_BATCH2_QUESTIONS,
  ...SHI_BATCH3_QUESTIONS,
  ...SHI_BATCH4_QUESTIONS,
  ...SHI_BATCH5_QUESTIONS,
  ...SHI_BATCH6_QUESTIONS,
  ...SHI_SCENARIO_QUESTIONS,
  ...SHI_SCENARIO_QUESTIONS_BATCH2,
  ...SHI_QUESTIONS_101_135,
  ...SHI_QUESTIONS_136_170,
  ...SHI_QUESTIONS_171_200,
  ...SHI_QUESTIONS_201_235,
  ...SHI_QUESTIONS_236_270,
  ...SHI_QUESTIONS_271_300,
  ...SHI_QUESTIONS_301_350,
  ...SHI_QUESTIONS_351_400,
  ...SHI_QUESTIONS_401_450,
  ...SHI_QUESTIONS_451_500,
  ...SHI_QUESTIONS_501_550,
  ...SHI_QUESTIONS_BATCH_551_600,
  ...SHI_QUESTIONS_BATCH_601_650,
  ...SHI_QUESTIONS_BATCH_651_700,
  ...SHI_QUESTIONS_BATCH_701_759,
];

// Deduplicate questions by ID ensuring latest definitions overwrite earlier ones
const questionMap = new Map<string, Question>();
rawQuestionsList.forEach((q) => {
  questionMap.set(q.id, q);
});

export const ALL_SHI_PART1_QUESTIONS: Question[] = Array.from(questionMap.values());

export {
  SHI_SCENARIO_QUESTIONS,
  SHI_QUESTIONS_101_135,
  SHI_QUESTIONS_136_170,
  SHI_QUESTIONS_171_200,
  SHI_QUESTIONS_201_235,
  SHI_QUESTIONS_236_270,
  SHI_QUESTIONS_271_300,
  SHI_QUESTIONS_301_350,
  SHI_QUESTIONS_351_400,
  SHI_QUESTIONS_401_450,
  SHI_QUESTIONS_451_500,
  SHI_QUESTIONS_501_550,
  SHI_QUESTIONS_BATCH_551_600,
  SHI_QUESTIONS_BATCH_601_650,
  SHI_QUESTIONS_BATCH_651_700,
  SHI_QUESTIONS_BATCH_701_759,
};

