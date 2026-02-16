import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ExtractedData } from "@/utils/ocrSimulator";
import { formatDate, generateUniqueCode } from "@/utils/generateCode";
import { useMemo } from "react";
import { Send, CalendarDays, Hash } from "lucide-react";

interface DocumentFormProps {
  extractedData: ExtractedData | null;
  onSubmit: () => void;
  isReady: boolean;
}

const DocumentForm = ({ extractedData, onSubmit }: DocumentFormProps) => {
  const currentDate = formatDate(new Date());
  const uniqueCode = useMemo(() => generateUniqueCode(), []);

  const fields = [
    { label: "Document Number", key: "documentNumber" as const, icon: null },
    { label: "Registration Number", key: "registrationNumber" as const, icon: null },
    { label: "Registration Date", key: "registrationDate" as const, icon: null },
    { label: "Property Address", key: "propertyAddress" as const, icon: null },
    { label: "State", key: "state" as const, icon: null },
    { label: "District", key: "district" as const, icon: null },
    { label: "PIN Code", key: "pinCode" as const, icon: null },
    { label: "Owner Name", key: "ownerName" as const, icon: null },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {fields.map((field, index) => (
          <div
            key={field.key}
            className="space-y-2 animate-slide-up"
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <Label htmlFor={field.key} className="text-sm font-medium text-foreground">
              {field.label}
            </Label>
            <Input
              id={field.key}
              value={extractedData?.[field.key] ?? ""}
              readOnly
              className={`transition-all duration-300 ${
                extractedData?.[field.key]
                  ? "bg-primary/5 border-primary/30 text-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
              placeholder={extractedData ? "" : "Waiting for document..."}
            />
          </div>
        ))}
      </div>

      {/* Auto-generated fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3 border-t border-border">
        <div className="space-y-2 animate-slide-up" style={{ animationDelay: "500ms" }}>
          <Label className="text-sm font-medium text-foreground flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-accent" />
            Date (Auto-generated)
          </Label>
          <Input
            value={currentDate}
            readOnly
            className="bg-accent/5 border-accent/30 text-foreground font-medium"
          />
        </div>
        <div className="space-y-2 animate-slide-up" style={{ animationDelay: "560ms" }}>
          <Label className="text-sm font-medium text-foreground flex items-center gap-2">
            <Hash className="h-4 w-4 text-accent" />
            Unique Code (Auto-generated)
          </Label>
          <Input
            value={uniqueCode}
            readOnly
            className="bg-accent/5 border-accent/30 text-foreground font-mono font-medium tracking-wider"
          />
        </div>
      </div>

      <div className="pt-4">
        <Button
          type="submit"
          disabled={!extractedData}
          className="w-full h-12 text-base font-semibold transition-all duration-300 disabled:opacity-40"
          size="lg"
        >
          <Send className="h-5 w-5 mr-2" />
          Submit Proposal
        </Button>
      </div>
    </form>
  );
};

export default DocumentForm;
