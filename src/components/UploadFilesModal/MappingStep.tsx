import { type FC, useCallback, useState } from 'react';
import { ArrowRight } from 'lucide-react';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/Select';
import { type Student, students } from '@/students';
import FilePreview from '@/components/FilePreview';
import StudentCard from '@/components/StudentCard';

import type { MappingStepProps } from './types';
import { type FileMapping, MATCH_STATUS } from '@/types/shared';

const MappingStep: FC<MappingStepProps> = ({ fileMappings, setFileMappings }) => {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const getPlaceholderText = (mapping: FileMapping) => {
    return mapping.matchStatus === MATCH_STATUS.NO_MATCH
      ? 'No Match Found'
      : mapping.matchStatus === MATCH_STATUS.MULTIPLE_MATCHES
        ? 'Multiple Potential Matches'
        : 'Select Student';
  };

  const updateFileMapping = useCallback(
    (index: number, student: Student | null) => {
      setFileMappings((prev) => {
        const updated = [...prev];
        updated[index] = {
          ...updated[index],
          selectedStudent: student,
          matchStatus: student ? MATCH_STATUS.MATCHED : MATCH_STATUS.NO_MATCH,
        };
        return updated;
      });
      setEditingIndex(null);
    },
    [setFileMappings],
  );

  const getStudentsForMapping = useCallback((mapping: FileMapping, isEditing: boolean) => {
    if (isEditing && mapping.matchStatus === MATCH_STATUS.MATCHED) {
      return students;
    }
    return mapping.potentialMatches.length > 0 ? mapping.potentialMatches : students;
  }, []);

  return (
    <div className="h-[calc(100vh-200px)] max-h-[568px] overflow-y-auto">
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="flex flex-1 text-sm font-medium">File Name</p>
        <p className="flex flex-1 text-sm font-medium">Mapped to</p>
      </div>

      {fileMappings.map((mapping, index) => (
        <div key={index} className="flex items-center justify-between gap-2 py-3">
          <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
            <FilePreview file={mapping.file} />
            <ArrowRight className="h-4 w-4" />
          </div>

          <div className="flex min-w-0 flex-1 items-center gap-2">
            <div className="min-w-0 flex-1">
              {mapping.selectedStudent &&
              mapping.matchStatus === MATCH_STATUS.MATCHED &&
              editingIndex !== index ? (
                <StudentCard
                  student={mapping.selectedStudent}
                  onEdit={() => setEditingIndex(index)}
                />
              ) : (
                <Select
                  open={editingIndex === index || undefined}
                  onOpenChange={(open) => {
                    if (!open) setEditingIndex(null);
                  }}
                  value={mapping.selectedStudent?.id || ''}
                  onValueChange={(value) => {
                    const student = students.find((s) => s.id === value);
                    updateFileMapping(index, student || null);
                  }}
                >
                  <SelectTrigger
                    className={`w-full ${
                      mapping.matchStatus === MATCH_STATUS.NO_MATCH
                        ? 'border-red-60 data-[placeholder]:text-red-60'
                        : mapping.matchStatus === MATCH_STATUS.MULTIPLE_MATCHES &&
                          'border-yellow-500'
                    }`}
                  >
                    <SelectValue placeholder={getPlaceholderText(mapping)} />
                  </SelectTrigger>

                  <SelectContent>
                    {getStudentsForMapping(mapping, editingIndex === index).map((student) => (
                      <SelectItem key={student.id} value={student.id}>
                        <div className="flex flex-col">
                          <span className="font-medium">{student.name}</span>
                          <span className="text-muted-foreground text-xs">{student.studentID}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MappingStep;
