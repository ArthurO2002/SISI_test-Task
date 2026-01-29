import type { FC } from 'react';
import { FileIcon, X } from 'lucide-react';
import { formatFileSize } from '@/utils/helperFunctions';
import Button from '@/components/ui/Button';

import type { FilePreviewProps } from './types';

const FilePreview: FC<FilePreviewProps> = ({ file, removeFile }) => (
  <div className="flex min-w-0 items-center justify-between">
    <div className="flex min-w-0 items-center gap-2">
      <div className="bg-secondary-90 shrink-0 rounded-md p-2">
        <FileIcon className="text-secondary-50 h-6 w-6" />
      </div>

      <div className="flex min-w-0 flex-col">
        <p className="md:text--label-small text-neutral-0 truncate">{file.name}</p>
        <p className="text-neutral-0 text--body-x-small">{formatFileSize(file.size)}</p>
      </div>
    </div>

    {removeFile && (
      <Button variant="outline" size="sm" onClick={removeFile} className="shrink-0">
        <X className="text-neutral-20 h-5 w-5" />
      </Button>
    )}
  </div>
);

export default FilePreview;
