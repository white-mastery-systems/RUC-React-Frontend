"use client";

import { useRef, useState, useEffect } from "react";
import SignatureCanvas from "react-signature-canvas";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";

interface SignatureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (signature: string, date: string, type: "draw" | "upload") => void;
}

const SignatureModal: React.FC<SignatureModalProps> = ({
  isOpen,
  onClose,
  onSave,
}) => {
  const sigCanvas = useRef<SignatureCanvas | null>(null);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"draw" | "upload">("draw");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (uploadFile) {
      const objectUrl = URL.createObjectURL(uploadFile);
      setPreviewUrl(objectUrl);

      return () => {
        URL.revokeObjectURL(objectUrl);
        setPreviewUrl(null);
      };
    }
  }, [uploadFile]);

  const handleSave = () => {
    const today = new Date().toLocaleDateString("en-GB");
    if (mode === "draw") {
      if (sigCanvas.current?.isEmpty()) {
        setError("Please provide a signature.");
        return;
      }
      const signatureData = sigCanvas.current?.toDataURL("image/png") || "";
      onSave(signatureData, today, "draw");
    } else {
      if (!uploadFile) {
        setError("Please upload a signature file.");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        onSave(reader.result as string, today, "upload");
      };
      reader.readAsDataURL(uploadFile);
    }
    onClose();
  };

  const handleClear = () => {
    if (mode === "draw") sigCanvas.current?.clear();
    if (mode === "upload") {
      setUploadFile(null);
      setPreviewUrl(null);
    }
    setError("");
  };

  return (
    <div className="bg-[#1d1c0f]">
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="theme-pickleball min-h-[500px] items-start bg-primary-foreground">
          <DialogHeader className="py-3">
            <DialogTitle className="text-xl">Provide Signature</DialogTitle>
          </DialogHeader>

          <Tabs
            defaultValue="draw"
            value={mode}
            onValueChange={(value) => {
              setMode(value as "draw" | "upload");
              setError("");
            }}
          >
            <TabsList className="w-full mb-4 bg-transparent border-2 border-primary py-6 px-2">
              <TabsTrigger
                value="draw"
                className="w-1/2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                Draw
              </TabsTrigger>
              <TabsTrigger
                value="upload"
                className="w-1/2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                Upload
              </TabsTrigger>
            </TabsList>

            {/* Fixed height wrapper for both tabs */}
            <div className="min-h-[220px]">
              <TabsContent value="draw">
                <div className="border rounded-md p-2">
                  <SignatureCanvas
                    ref={sigCanvas}
                    penColor="black"
                    canvasProps={{
                      width: 400,
                      height: 200,
                      className: "bg-white mx-auto",
                    }}
                  />
                </div>
              </TabsContent>

              <TabsContent value="upload">
                <div className="space-y-2">
                  <input
                    type="file"
                    accept=".png,.jpg,.jpeg"
                    onChange={(e) =>
                      setUploadFile(e.target.files?.[0] || null)
                    }
                    className="block w-full text-white"
                  />
                  {uploadFile && previewUrl && (
                    <img
                      src={previewUrl}
                      alt="Uploaded signature preview"
                      className="max-h-[200px] rounded border border-white/20"
                    />
                  )}
                </div>
              </TabsContent>
            </div>
          </Tabs>

          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

          <DialogFooter className="mt-4 flex justify-between w-full">
            <Button
              variant="outline"
              className="border-primary hover:bg-primary hover:text-primary-foreground text-primary font-semibold"
              onClick={handleClear}
            >
              Clear
            </Button>
            <Button
              className="bg-primary hover:bg-primary text-primary-foreground font-semibold"
              onClick={handleSave}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SignatureModal;
