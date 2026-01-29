import { type FC, useState, useMemo } from 'react';
import { SearchIcon } from 'lucide-react';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/Select';
import { Input } from '@/components/ui/Input';
import type { MappingField } from '@/types/shared';
import FilePreview from '@/components/FilePreview';
import FileDropzone from '@/components/FileDropZone';

import type { UploadStepProps } from './types';

const UploadStep: FC<UploadStepProps> = ({ selectedField, setFiles, files, setSelectedField }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFiles = useMemo(() => {
    if (!searchQuery.trim()) return files;

    const searchLower = searchQuery.toLowerCase();
    return files.filter((file) => file.name.toLowerCase().includes(searchLower));
  }, [files, searchQuery]);

  const removeFile = (fileToRemove: File) => {
    setFiles((prev) => prev.filter((file) => file !== fileToRemove));
  };

  return (
    <div
      className={`flex max-h-[542px] flex-col gap-6 overflow-y-auto px-1 ${files.length > 1 ? 'h-[calc(100vh-297px)]' : 'h-full'}`}
    >
      <div className="flex flex-col gap-2">
        <label className="text-neutral-20 text--label-small block">Map File Name to Field</label>
        <Select
          value={selectedField}
          onValueChange={(value) => setSelectedField(value as MappingField)}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="id">Portal ID</SelectItem>
            <SelectItem value="name">Name</SelectItem>
            <SelectItem value="studentID">Student ID</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <FileDropzone setFiles={setFiles} />

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label className="text-neutral-20 text--label-small block">Files ({files.length})</label>
          <Input
            Icon={SearchIcon}
            value={searchQuery}
            placeholder="Search"
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {files.length > 0 ? (
          <div className="space-y-2 p-2">
            {filteredFiles.map((file) => (
              <FilePreview
                key={file.name + file.size}
                file={file}
                removeFile={() => removeFile(file)}
              />
            ))}
          </div>
        ) : filteredFiles.length > 0 ? (
          <p className="text-muted-foreground py-4 text-center text-sm">
            No files match your search
          </p>
        ) : null}
      </div>
    </div>
  );
};

export default UploadStep;
