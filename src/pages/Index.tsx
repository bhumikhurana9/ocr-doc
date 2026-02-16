import { useState } from "react";
import { FileSearch } from "lucide-react";
import DocumentUpload from "@/components/DocumentUpload";
import DocumentForm from "@/components/DocumentForm";
import ThankYouPage from "@/components/ThankYouPage";
import { simulateOCR, ExtractedData } from "@/utils/ocrSimulator";

const Index = () => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedData, setExtractedData] = useState<ExtractedData | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFileUpload = async (file: File) => {
    setUploadedFile(file);
    setIsProcessing(true);
    setExtractedData(null);

    try {
      const data = await simulateOCR(file.name);
      setExtractedData(data);
    } catch (error) {
      console.error("OCR processing failed:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setUploadedFile(null);
    setExtractedData(null);
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return <ThankYouPage onReset={handleReset} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex items-center gap-3 px-4 py-5">
          <div className="rounded-lg bg-primary p-2">
            <FileSearch className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Document Analysis</h1>
            <p className="text-sm text-muted-foreground">Upload & auto-fill with OCR</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto max-w-3xl px-4 py-8 space-y-8">
        {/* Upload Section */}
        <section className="animate-fade-in">
          <h2 className="text-lg font-semibold text-foreground mb-3">1. Upload Document</h2>
          <DocumentUpload
            onFileUpload={handleFileUpload}
            isProcessing={isProcessing}
            uploadedFile={uploadedFile}
          />
        </section>

        {/* Form Section */}
        <section className="animate-fade-in" style={{ animationDelay: "200ms" }}>
          <h2 className="text-lg font-semibold text-foreground mb-3">2. Extracted Information</h2>
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <DocumentForm
              extractedData={extractedData}
              onSubmit={handleSubmit}
              isReady={!!extractedData}
            />
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
