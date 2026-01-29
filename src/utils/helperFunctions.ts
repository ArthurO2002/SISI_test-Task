import type { MappingField } from '@/types/shared';
import type { Student } from '@/students';

const normalize = (str: string): string =>
  str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

const uniqueById = (students: Student[]): Student[] => [
  ...new Map(students.map((s) => [s.id, s])).values(),
];

export const findMatchingStudents = (
  filename: string,
  field: MappingField,
  students: Student[],
): Student[] => {
  if (!filename || !field || !students || !Array.isArray(students)) return [];

  const basename = filename.replace(/\.[^/.]+$/, '').trim();

  if (field === 'id') {
    const ids = basename.match(/\d+/g) || [];
    return uniqueById(ids.flatMap((id) => students.filter((s) => s.id === id)));
  }

  if (field === 'studentID') {
    const studentIds = basename.match(/\d{3}-\d{3}/g) || [];
    return uniqueById(studentIds.flatMap((id) => students.filter((s) => s.studentID === id)));
  }

  const searchNorm = normalize(basename);
  const searchTokens = new Set(searchNorm.split(/[\s_\-()]+/).filter(Boolean));

  return uniqueById(
    students.filter((s) => {
      const nameTokens = normalize(s.name).split(/\s+/).filter(Boolean);
      return nameTokens.every((token) => searchTokens.has(token));
    }),
  );
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  const DECIMAL_PLACES = 2;
  const factor = Math.pow(10, DECIMAL_PLACES);

  const roundedValue = Math.round((bytes / Math.pow(k, i)) * factor) / factor;

  return `${roundedValue} ${sizes[i]}`;
};
