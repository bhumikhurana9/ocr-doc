import { CheckCircle2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ThankYouPageProps {
  onReset: () => void;
}

const ThankYouPage = ({ onReset }: ThankYouPageProps) => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="max-w-md w-full text-center animate-fade-in">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
          <CheckCircle2 className="h-12 w-12 text-success animate-pulse-soft" />
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-3">Thank You!</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Thank you for submitting the proposal. Your document has been processed successfully.
        </p>
        <Button onClick={onReset} variant="outline" className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Submit Another Document
        </Button>
      </div>
    </div>
  );
};

export default ThankYouPage;
