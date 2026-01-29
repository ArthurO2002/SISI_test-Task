import type { Student } from '@/students';

export interface StudentCardProps {
  student: Student;
  onEdit: () => void;
}
