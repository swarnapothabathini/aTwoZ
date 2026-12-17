import type { Problem } from '../../types/dsa';
import { STRIVER_STEPS_1_TO_4 } from './steps1to4';
import { STRIVER_STEPS_1_TO_4_EXTRA } from './steps1to4_extra';
import { STRIVER_STEPS_5_TO_10 } from './steps5to10';
import { STRIVER_STEPS_11_TO_18 } from './steps11to18';
import { STRIVER_BATCH2_TEN } from './batch2_ten';
import { STRIVER_BATCH3_TEN } from './batch3_ten';
import { STRIVER_BATCH4_TEN } from './batch4_ten';
import { STRIVER_BATCH5_TEN } from './batch5_ten';
import { STRIVER_BATCH6_TEN } from './batch6_ten';
import { STACK_QUEUE_P1_P2 } from './stack_queue_p1_p2';
import { STACK_QUEUE_P3_P4 } from './stack_queue_p3_p4';
import { ARRAYS_HARD_MEDIUM_BATCH } from './arrays_hard_medium_batch';

export const STRIVER_PROBLEMS: Problem[] = [
  ...STRIVER_STEPS_1_TO_4,
  ...STRIVER_STEPS_1_TO_4_EXTRA,
  ...STRIVER_STEPS_5_TO_10,
  ...STRIVER_STEPS_11_TO_18,
  ...STRIVER_BATCH2_TEN,
  ...STRIVER_BATCH3_TEN,
  ...STRIVER_BATCH4_TEN,
  ...STRIVER_BATCH5_TEN,
  ...STRIVER_BATCH6_TEN,
  ...STACK_QUEUE_P1_P2,
  ...STACK_QUEUE_P3_P4,
  ...ARRAYS_HARD_MEDIUM_BATCH,
];
