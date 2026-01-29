import type { FileMapping, MappingField } from '@/types/shared';
import type { setStateType } from '@/types/global';

export interface UploadStepProps {
  selectedField?: MappingField;
  setFiles: setStateType<File[]>;
  files: File[];
  setSelectedField: setStateType<MappingField | undefined>;
}

export interface MappingStepProps {
  fileMappings: FileMapping[];
  setFileMappings: setStateType<FileMapping[]>;
}
