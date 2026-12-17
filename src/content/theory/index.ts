import type { TheoryModule } from '../../types/dsa';
import { THEORY_PART_1 } from './part1';
import { THEORY_PART_2 } from './part2';
import { THEORY_PART_3 } from './part3';

export const THEORY_MODULES: Record<string, TheoryModule> = {
  ...THEORY_PART_1,
  ...THEORY_PART_2,
  ...THEORY_PART_3,
};

export function getTheoryByTopicId(topicId: string): TheoryModule | undefined {
  return THEORY_MODULES[topicId];
}
