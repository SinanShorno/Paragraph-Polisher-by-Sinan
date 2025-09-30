
import { ParagraphType } from './types';

export const MAX_FILE_SIZE_MB = 10;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
export const MAX_FILES = 4;
export const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export const PARAGRAPH_TYPE_OPTIONS: ParagraphType[] = [
  ParagraphType.Descriptive,
  ParagraphType.Narrative,
  ParagraphType.CauseEffect,
  ParagraphType.Argumentative,
  ParagraphType.Expository,
];
