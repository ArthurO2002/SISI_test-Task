import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { CloudUpload } from 'lucide-react';

import { cn } from '@/lib/utils';

import type { FileDropzoneProps } from './types';

const FileDropzone = ({ setFiles }: FileDropzoneProps) => {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      setFiles((prevFiles) => {
        const existing = new Set(prevFiles.map((f) => `${f.name}-${f.size}`));
        const filtered = acceptedFiles.filter((f) => !existing.has(`${f.name}-${f.size}`));
        return [...prevFiles, ...filtered];
      });
    },
    [setFiles],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: true,
    maxSize: 10 * 1024 * 1024, // 10MB
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
    },
  });

  return (
    <div
      {...getRootProps()}
      className={cn(
        'flex h-[160px] cursor-pointer flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed p-8 text-center transition-colors',
        isDragActive
          ? 'border-blue-500 bg-blue-50'
          : 'bg-neutral-99 border-neutral-80 hover:border-neutral-70',
      )}
    >
      <input {...getInputProps()} />
      <CloudUpload className="text-neutral-20 h-10 w-10" />
      <div>
        {isDragActive ? (
          <p className="font-medium text-blue-600">Drop the files here ...</p>
        ) : (
          <div>
            <p className="text--label-small text-neutral-20">File upload</p>
            <p className="text--body-x-small text-neutral-40">
              Drag & drop your files here or click to browse
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
export default FileDropzone;
