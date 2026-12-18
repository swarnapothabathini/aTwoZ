import type { Problem, TrackId } from '../types/dsa';
import { STRIVER_PROBLEMS } from '../content/striver';
import { INTERVIEW_PROBLEMS } from '../content/interview/interviewProblems';
import { LEETCODE_EXTRA_PROBLEMS } from '../content/collections/leetcodeExtra';
import { GFG_EXTRA_PROBLEMS } from '../content/collections/gfgExtra';
import { COMPANY_INTERVIEW_PROBLEMS } from '../content/collections/companyInterview';
import { ADVANCED_CHALLENGE_PROBLEMS } from '../content/collections/advancedChallenges';
import { FAANG_STRINGS_PART_1 } from '../content/collections/faangStrings';
import { FAANG_STRINGS_PART_2 } from '../content/collections/faangStringsPart2';

export const ALL_PROBLEMS: Problem[] = [
  ...STRIVER_PROBLEMS,
  ...LEETCODE_EXTRA_PROBLEMS,
  ...GFG_EXTRA_PROBLEMS,
  ...INTERVIEW_PROBLEMS,
  ...COMPANY_INTERVIEW_PROBLEMS,
  ...FAANG_STRINGS_PART_1,
  ...FAANG_STRINGS_PART_2,
  ...ADVANCED_CHALLENGE_PROBLEMS,
];

export function getProblemById(id: string): Problem | undefined {
  return ALL_PROBLEMS.find((p) => p.id === id);
}

export function getProblemsByTopic(topicId: string, track?: TrackId): Problem[] {
  return ALL_PROBLEMS.filter(
    (p) => p.topicId === topicId && (!track || p.track === track)
  ).sort((a, b) => a.order - b.order);
}

export function getProblemCoverageStats() {
  const total = ALL_PROBLEMS.length;
  const with4Langs = ALL_PROBLEMS.filter((p) => {
    const opt = p.approaches.optimal.codeByLang;
    return Boolean(opt?.cpp && opt?.java && opt?.python && opt?.javascript);
  }).length;
  const withTelugu = ALL_PROBLEMS.filter((p) => Boolean(p.statement.summary.te)).length;
  const withCustomViz = ALL_PROBLEMS.filter((p) => Boolean(p.visualization)).length;

  return {
    total,
    striverCount: STRIVER_PROBLEMS.length,
    leetcodeExtraCount: LEETCODE_EXTRA_PROBLEMS.length,
    gfgExtraCount: GFG_EXTRA_PROBLEMS.length,
    companyCount:
      INTERVIEW_PROBLEMS.length +
      COMPANY_INTERVIEW_PROBLEMS.length +
      FAANG_STRINGS_PART_1.length +
      FAANG_STRINGS_PART_2.length,
    advancedCount: ADVANCED_CHALLENGE_PROBLEMS.length,
    with4Langs,
    withTelugu,
    withCustomViz,
  };
}
