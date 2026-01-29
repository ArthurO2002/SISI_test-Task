import { type FC } from 'react';
import { PencilIcon } from 'lucide-react';

import Button from '@/components/ui/Button';

import type { StudentCardProps } from './types';

const StudentCard: FC<StudentCardProps> = ({ student, onEdit }) => (
  <div className="flex w-full min-w-0 items-center justify-between">
    <div className="flex min-w-0 gap-2">
      <div className="h-10 w-10 overflow-hidden rounded-full">
        <img
          src={student.imageURL}
          className="rounded-full object-cover"
          width={40}
          height={40}
          alt="student_avatar"
        />
      </div>

      <div className="flex min-w-0 flex-col">
        <div className="text-neutral-0 text--label-small truncate">{student.name}</div>
        <div className="text-neutral-0 text--label-small">{student.studentID}</div>
      </div>
    </div>

    <Button variant="outline" size="sm" onClick={onEdit}>
      <PencilIcon className="text-neutral-20 h-5 w-5" />
    </Button>
  </div>
);

export default StudentCard;
