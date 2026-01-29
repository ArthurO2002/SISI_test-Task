import type { Student } from '@/students';

export type MappingField = 'id' | 'name' | 'studentID';

export const MATCH_STATUS = {
  MATCHED: 'matched',
  NO_MATCH: 'no-match',
  MULTIPLE_MATCHES: 'multiple-matches',
} as const;

export type MatchStatus = (typeof MATCH_STATUS)[keyof typeof MATCH_STATUS];

export interface FileMapping {
  file: File;
  matchStatus: MatchStatus;
  selectedStudent: Student | null;
  potentialMatches: Student[];
}
