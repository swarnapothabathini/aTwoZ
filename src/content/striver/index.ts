import type { Problem } from '../../types/dsa';
import { STRIVER_STEPS_1_TO_4 } from './steps1to4';
import { STRIVER_STEPS_1_TO_4_EXTRA } from './steps1to4_extra';
import { STRIVER_STEPS_5_TO_10 } from './steps5to10';
import { STRIVER_STEPS_11_TO_18 } from './steps11to18';

export const STRIVER_PROBLEMS: Problem[] = [
  ...STRIVER_STEPS_1_TO_4,
  ...STRIVER_STEPS_1_TO_4_EXTRA,
  ...STRIVER_STEPS_5_TO_10,
  ...STRIVER_STEPS_11_TO_18,
];
