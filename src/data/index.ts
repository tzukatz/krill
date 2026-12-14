import { buildPrompt } from '../game/bank';
import type { Prompt } from '../game/types';
import { PROMPTS_A } from './prompts-a';
import { PROMPTS_B } from './prompts-b';
import { PROMPTS_C } from './prompts-c';
import { PROMPTS_D } from './prompts-d';

export const PROMPT_DEFS = [...PROMPTS_A, ...PROMPTS_B, ...PROMPTS_C, ...PROMPTS_D];
export const PROMPTS: Prompt[] = PROMPT_DEFS.map(buildPrompt);
