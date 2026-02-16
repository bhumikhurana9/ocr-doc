export interface ExtractedData {
  documentNumber: string;
  registrationNumber: string;
  registrationDate: string;
  propertyAddress: string;
  state: string;
  district: string;
  pinCode: string;
  ownerName: string;
}

// Simulates OCR extraction from a document
export function simulateOCR(fileName: string): Promise<ExtractedData> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulate extracted data based on file
      resolve({
        documentNumber: `DOC/${Math.floor(100000 + Math.random() * 900000)}`,
        registrationNumber: `REG-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        registrationDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(1 + Math.random() * 28)).toISOString().split('T')[0],
        propertyAddress: "Plot No. 42, Sector 15, New Housing Colony",
        state: "Maharashtra",
        district: "Pune",
        pinCode: "411001",
        ownerName: "Rajesh Kumar Sharma",
      });
    }, 2000); // 2 second delay to simulate processing
  });
}
