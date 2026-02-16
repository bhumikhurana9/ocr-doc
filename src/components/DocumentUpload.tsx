import { useCallback, useState } from "react";
import { Upload, FileText, Loader2 } from "lucide-react";

interface DocumentUploadProps {
  onFileUpload: (file: File) => void;
  isProcessing: boolean;
  uploadedFile: File | null;
}

const DocumentUpload = ({ onFileUpload, isProcessing, uploadedFile }: DocumentUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(e.type === "dragenter" || e.type === "dragover");
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (file) onFileUpload(file);
    },
    [onFileUpload]
  );

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFileUpload(file);
  };

  return (
    <div
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      className={`relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 transition-all duration-300 cursor-pointer ${
        isDragging
          ? "border-primary bg-upload-hover scale-[1.02]"
          : uploadedFile
          ? "border-success bg-success/5"
          : "border-upload-border bg-upload hover:bg-upload-hover hover:border-primary"
      }`}
      onClick={() => document.getElementById("file-input")?.click()}
    >
      <input
        id="file-input"
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,.tiff,.bmp"
        onChange={handleFileInput}
        className="hidden"
      />

      {isProcessing ? (
        <div className="flex flex-col items-center gap-4 animate-fade-in">
          <Loader2 className="h-12 w-12 text-primary animate-spin" />
          <div className="text-center">
            <p className="font-semibold text-foreground">Analyzing Document...</p>
            <p className="text-sm text-muted-foreground mt-1">Extracting information via OCR</p>
          </div>
        </div>
      ) : uploadedFile ? (
        <div className="flex flex-col items-center gap-3 animate-fade-in">
          <FileText className="h-12 w-12 text-success" />
          <div className="text-center">
            <p className="font-semibold text-foreground">{uploadedFile.name}</p>
            <p className="text-sm text-muted-foreground mt-1">Document processed successfully</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <div className="rounded-full bg-primary/10 p-4">
            <Upload className="h-8 w-8 text-primary" />
          </div>
          <div className="text-center">
            <p className="font-semibold text-foreground">
              Drop your document here or <span className="text-primary underline">browse</span>
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Supports PDF, JPG, PNG, TIFF, BMP
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentUpload;
