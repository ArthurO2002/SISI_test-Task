import { type FC, Fragment, useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/Dialog';
import { submit } from '@/submit';
import { students, type Student } from '@/students';
import Button from '@/components/ui/Button';
import { type FileMapping, type MappingField, MATCH_STATUS } from '@/types/shared';
import { findMatchingStudents } from '@/utils/helperFunctions';
import UploadStep from '@/components/UploadFilesModal/UploadStep.tsx';
import MappingStep from '@/components/UploadFilesModal/MappingStep.tsx';
import { Spinner } from '@/components/ui/Spinner';

const UploadFilesModal: FC = () => {
  const [open, setOpen] = useState(true);
  const [step, setStep] = useState<number>(1);
  const [selectedField, setSelectedField] = useState<MappingField | undefined>();
  const [files, setFiles] = useState<File[]>([]);
  const [fileMappings, setFileMappings] = useState<FileMapping[]>([]);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isNextButtonDisabled =
    isSubmitting || (step === 1 && (files.length === 0 || !selectedField));

  const resetAll = () => {
    setStep(1);
    setSelectedField(undefined);
    setFiles([]);
    setFileMappings([]);
    setErrorMessage('');
  };

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);

    if (!newOpen) {
      resetAll();
    }
  };

  const matchedMappings = useMemo(() => {
    if (!files.length || !selectedField) return [];

    return files.map((file) => {
      const matches = findMatchingStudents(file.name, selectedField, students);

      let matchStatus: FileMapping['matchStatus'] = MATCH_STATUS.NO_MATCH;
      let selectedStudent: Student | null = null;

      if (matches.length === 1) {
        matchStatus = MATCH_STATUS.MATCHED;
        selectedStudent = matches[0];
      } else if (matches.length > 1) {
        matchStatus = MATCH_STATUS.MULTIPLE_MATCHES;
      }

      return {
        file,
        matchStatus,
        selectedStudent,
        potentialMatches: matches,
      };
    });
  }, [files, selectedField]);

  const handleBack = () => {
    if (step === 1 && files.length > 0) {
      resetAll();
    }

    if (step === 2) {
      setErrorMessage('');
      setStep(1);
      setFileMappings([]);
    }
  };

  const handleCancel = () => {
    setOpen(false);
  };

  const handleConfirmUpload = async () => {
    const allMapped = fileMappings.every((mapping) => mapping.selectedStudent);

    if (!allMapped) {
      setErrorMessage('Please map each file to the correct student.');
      return;
    }

    try {
      setIsSubmitting(true);

      const submissions = fileMappings.map((mapping) => ({
        file: mapping.file,
        studentID: mapping.selectedStudent!.id,
        fileName: mapping.file.name,
        fileContentType: mapping.file.type,
      }));

      await submit(submissions);

      resetAll();
      setOpen(false);
    } catch (error) {
      console.error('Upload failed:', error);
      setErrorMessage('Upload failed, please try again');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = async () => {
    if (step === 1 && files.length > 0 && selectedField) {
      setFileMappings(matchedMappings);
      setStep(2);
    }

    if (step === 2) {
      await handleConfirmUpload();
    }
  };

  const buttonText =
    step === 1 ? (
      <Fragment>
        Next <ArrowRight size={20} />
      </Fragment>
    ) : (
      'Confirm & Upload'
    );

  return (
    <div className="space-y-4 p-10">
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>
          <Button>Upload Files</Button>
        </DialogTrigger>
        <DialogContent className="h-full max-h-[786px] w-full max-w-[700px]">
          <DialogHeader>
            <div>
              <DialogTitle>{step === 1 ? 'Upload Files' : 'File Name Mapping'}</DialogTitle>
              <h3 className="text--body-x-small text-neutral-20">Advanced Bulk Upload</h3>
              {errorMessage && <p className="text--body-x-small text-red-60"> {errorMessage}</p>}
            </div>

            {step === 1 && (
              <DialogDescription>
                Description and instructions lorem ipsum dolor sit amet, consectetur adipiscing
                elit, sed do eiusmod tempor incididunt ut
              </DialogDescription>
            )}
          </DialogHeader>

          {step === 1 && (
            <UploadStep
              selectedField={selectedField}
              setFiles={setFiles}
              files={files}
              setSelectedField={setSelectedField}
            />
          )}

          {step === 2 && (
            <MappingStep fileMappings={fileMappings} setFileMappings={setFileMappings} />
          )}

          <DialogFooter>
            <div className="flex w-full items-center justify-between">
              <Button variant="outline" onClick={handleCancel}>
                Cancel
              </Button>

              <div className="flex gap-2">
                {files.length > 0 && (
                  <Button variant="secondary" onClick={handleBack}>
                    Back
                  </Button>
                )}

                <Button disabled={isNextButtonDisabled} onClick={handleNext}>
                  {buttonText}

                  {isSubmitting && <Spinner className="min-h-5 min-w-5 text-neutral-100" />}
                </Button>
              </div>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UploadFilesModal;
