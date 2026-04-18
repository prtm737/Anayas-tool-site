"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import Cropper from "react-easy-crop";
import { Upload, Download, Printer, RefreshCw, Scissors, Crop, ArrowRight, Settings2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";

const PRESET_SIZES = {
  india: { width: 413, height: 531, name: "India Passport (3.5x4.5cm)" },
  us: { width: 600, height: 600, name: "US Visa (2x2 inch)" },
  uk: { width: 413, height: 531, name: "UK Passport (35x45mm)" },
};

const BG_COLORS = [
  { id: "white", value: "#ffffff", name: "White" },
  { id: "blue", value: "#0055A4", name: "Blue" },
  { id: "red", value: "#CE1126", name: "Red" },
  { id: "grey", value: "#e5e7eb", name: "Light Grey" },
];

const PAPER_SIZES = {
  A4: { width: 2480, height: 3508 },
  A5: { width: 1748, height: 2480 },
  "4x6": { width: 1200, height: 1800 },
};

type Step = "upload" | "ai_process" | "crop" | "export";

export default function PassportTool() {
  const [currentStep, setCurrentStep] = useState<Step>("upload");
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [croppedImage, setCroppedImage] = useState<string | null>(null);
  const [enhanced, setEnhanced] = useState(false);
  
  const [bgColor, setBgColor] = useState(BG_COLORS[0].value);
  const [selectedSize, setSelectedSize] = useState<keyof typeof PRESET_SIZES>("india");
  
  // Cropper state
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<{x: number, y: number, width: number, height: number} | null>(null);

  // Print Layout State
  const [copies, setCopies] = useState(6);
  const [paperSize, setPaperSize] = useState<keyof typeof PAPER_SIZES>("A4");
  const [photoStroke, setPhotoStroke] = useState("#000000");
  const [strokeWidth, setStrokeWidth] = useState(2);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file.");
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setOriginalImage(objectUrl);
    setProcessedImage(objectUrl); // Default to original
    setEnhanced(false);
    setCurrentStep("ai_process");
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
  });

  const handleRemoveBackground = async () => {
    if (!originalImage) return;
    
    const apiKey = "bBHpFH9EqKNCQtzB8V9oYx2o";

    const loadingToast = toast.loading("Removing background via Remove.bg...");
    
    try {
      // Fetch the blob from the object URL
      const response = await fetch(originalImage);
      const blob = await response.blob();
      
      const formData = new FormData();
      formData.append('size', 'auto');
      formData.append('image_file', blob, 'image.jpg');

      const apiResponse = await fetch('https://api.remove.bg/v1.0/removebg', {
        method: 'POST',
        headers: {
          'X-Api-Key': apiKey,
        },
        body: formData
      });

      if (!apiResponse.ok) {
        throw new Error(`${apiResponse.status}: ${apiResponse.statusText}`);
      }

      const resultBlob = await apiResponse.blob();
      const url = URL.createObjectURL(resultBlob);
      setProcessedImage(url);
      toast.success("Background removed successfully!", { id: loadingToast });
    } catch (error) {
      console.error(error);
      toast.error("Failed to remove background. Check API key.", { id: loadingToast });
    }
  };

  const handleEnhance = () => {
    setEnhanced(!enhanced);
    toast.success(enhanced ? "Enhancement removed" : "Photo enhanced!");
  };

  const onCropComplete = useCallback((croppedArea: {x: number, y: number, width: number, height: number}, croppedAreaPixels: {x: number, y: number, width: number, height: number}) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const createImage = (url: string): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
      const image = new Image();
      image.addEventListener("load", () => resolve(image));
      image.addEventListener("error", (error) => reject(error));
      image.src = url;
    });

  const generateCroppedImage = async () => {
    if (!processedImage || !croppedAreaPixels) return;

    try {
      const image = await createImage(processedImage);
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      if (!ctx) return;

      canvas.width = croppedAreaPixels.width;
      canvas.height = croppedAreaPixels.height;

      // Draw background color first
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Apply enhancement filters
      if (enhanced) {
        ctx.filter = "contrast(1.15) saturate(1.2) brightness(1.05)";
      }

      ctx.drawImage(
        image,
        croppedAreaPixels.x,
        croppedAreaPixels.y,
        croppedAreaPixels.width,
        croppedAreaPixels.height,
        0,
        0,
        croppedAreaPixels.width,
        croppedAreaPixels.height
      );

      // Reset filter
      ctx.filter = "none";

      const croppedUrl = canvas.toDataURL("image/jpeg", 0.95);
      setCroppedImage(croppedUrl);
      setCurrentStep("export");
    } catch (e) {
      console.error(e);
      toast.error("Failed to crop image.");
    }
  };

  const handleDownloadSingle = async () => {
    if (!croppedImage) return;
    const a = document.createElement("a");
    a.href = croppedImage;
    a.download = `passport_photo_${Date.now()}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    toast.success("Single photo downloaded!");
  };

  const handleDownloadSheet = async () => {
    if (!croppedImage) return;
    
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const paper = PAPER_SIZES[paperSize];
    canvas.width = paper.width;
    canvas.height = paper.height;

    // Fill white background for paper
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const image = await createImage(croppedImage);
    
    // Calculate layout
    const targetPhotoWidth = PRESET_SIZES[selectedSize].width;
    const targetPhotoHeight = PRESET_SIZES[selectedSize].height;
    
    // Add margin and stroke
    const margin = 40;
    
    let currentX = margin;
    let currentY = margin;
    
    for (let i = 0; i < copies; i++) {
      if (currentX + targetPhotoWidth > canvas.width - margin) {
        currentX = margin;
        currentY += targetPhotoHeight + margin;
      }
      
      if (currentY + targetPhotoHeight > canvas.height - margin) {
        toast.warning(`Could only fit ${i} photos on the sheet.`);
        break; // Doesn't fit anymore
      }

      // Draw stroke
      if (strokeWidth > 0) {
        ctx.fillStyle = photoStroke;
        ctx.fillRect(currentX - strokeWidth, currentY - strokeWidth, targetPhotoWidth + strokeWidth*2, targetPhotoHeight + strokeWidth*2);
      }

      ctx.drawImage(image, currentX, currentY, targetPhotoWidth, targetPhotoHeight);
      currentX += targetPhotoWidth + margin;
    }

    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/jpeg", 0.95);
    a.download = `print_sheet_${paperSize}_${Date.now()}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    toast.success("Print sheet downloaded!");
  };

  const StepIndicator = ({ step, icon: Icon, label }: { step: Step, icon: React.ElementType, label: string }) => {
    const isActive = currentStep === step;
    const isDone = 
      (step === "upload" && currentStep !== "upload") ||
      (step === "ai_process" && (currentStep === "crop" || currentStep === "export")) ||
      (step === "crop" && currentStep === "export");

    return (
      <div className="flex flex-col items-center gap-2">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
          isActive ? "bg-primary text-primary-foreground shadow-lg scale-110" :
          isDone ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
        }`}>
          <Icon className="h-5 w-5" />
        </div>
        <span className={`text-sm font-medium ${isActive ? "text-primary" : "text-muted-foreground"}`}>{label}</span>
      </div>
    );
  };

  return (
    <div className="container max-w-7xl py-8 px-4 mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Scissors className="h-8 w-8 text-primary" />
            AI Passport Size Photo Maker
          </h1>
        </div>
      </div>

      {/* Stepper */}
      <div className="flex items-center justify-center gap-8 mb-12">
        <StepIndicator step="upload" icon={Upload} label="Upload" />
        <div className="h-[2px] w-12 bg-border"></div>
        <StepIndicator step="ai_process" icon={RefreshCw} label="AI Process" />
        <div className="h-[2px] w-12 bg-border"></div>
        <StepIndicator step="crop" icon={Crop} label="Edit & Crop" />
        <div className="h-[2px] w-12 bg-border"></div>
        <StepIndicator step="export" icon={Printer} label="Export" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Workspace */}
        <div className="lg:col-span-3 space-y-6">
          {currentStep === "upload" && (
            <Card className="border-dashed border-2 border-border/50 bg-card/30">
              <CardContent>
                <div
                  {...getRootProps()}
                  className={`flex flex-col items-center justify-center py-32 px-4 text-center cursor-pointer transition-colors ${
                    isDragActive ? "bg-primary/5 rounded-xl" : "hover:bg-accent/5 rounded-xl"
                  }`}
                >
                  <input {...getInputProps()} />
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Upload className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-2">Upload your photo</h3>
                  <p className="text-muted-foreground max-w-sm mb-6">
                    Drag and drop an image here, or click to browse.
                  </p>
                  <Button size="lg" className="rounded-full px-8">Select Image</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === "ai_process" && processedImage && (
            <Card className="glass min-h-[500px] flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute top-4 right-4 flex gap-2 z-10">
                <Button variant={enhanced ? "default" : "secondary"} onClick={handleEnhance}>
                  <Sparkles className="mr-2 h-4 w-4" /> {enhanced ? "Enhanced" : "1-Click Enhance"}
                </Button>
                <Button onClick={() => setCurrentStep("crop")}>
                  Proceed to Crop <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              
              <div 
                className="w-full max-w-sm border-4 border-dashed border-border/50 rounded-lg p-2"
                style={{ backgroundColor: bgColor }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={processedImage} 
                  alt="Preview" 
                  className="w-full h-auto object-contain transition-all"
                  style={{ 
                    filter: enhanced ? "contrast(1.15) saturate(1.2) brightness(1.05)" : "none" 
                  }}
                />
              </div>
              
              <div className="mt-8 flex gap-4">
                <Button variant="outline" onClick={handleRemoveBackground}>
                  <Scissors className="mr-2 h-4 w-4" /> Remove Background
                </Button>
              </div>
            </Card>
          )}

          {currentStep === "crop" && processedImage && (
            <Card className="glass overflow-hidden">
              <div className="bg-muted p-4 flex items-center justify-between border-b border-border/40">
                <span className="font-medium">Edit & Crop Image</span>
                <Button onClick={generateCroppedImage}>
                  Apply Crop <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <CardContent className="p-0 relative h-[600px] bg-grid-white/[0.02]">
                <Cropper
                  image={processedImage}
                  crop={crop}
                  zoom={zoom}
                  aspect={PRESET_SIZES[selectedSize].width / PRESET_SIZES[selectedSize].height}
                  onCropChange={setCrop}
                  onCropComplete={onCropComplete}
                  onZoomChange={setZoom}
                  style={{
                    containerStyle: { 
                      backgroundColor: bgColor,
                      filter: enhanced ? "contrast(1.15) saturate(1.2) brightness(1.05)" : "none" 
                    }
                  }}
                />
              </CardContent>
              <div className="p-4 border-t border-border/40 flex items-center gap-4 bg-background">
                 <Label>Zoom</Label>
                 <input
                    type="range"
                    value={zoom}
                    min={1}
                    max={3}
                    step={0.1}
                    aria-labelledby="Zoom"
                    onChange={(e) => setZoom(Number(e.target.value))}
                    className="w-full max-w-sm"
                  />
              </div>
            </Card>
          )}

          {currentStep === "export" && croppedImage && (
            <Card className="glass overflow-hidden min-h-[600px] flex flex-col items-center justify-center bg-muted/30">
               <div className="text-center mb-6 mt-4">
                 <h3 className="font-semibold text-lg">Print Layout Preview</h3>
                 <p className="text-sm text-muted-foreground">{paperSize} Paper • {copies} Copies</p>
               </div>
               
               <div className="w-full overflow-auto p-4 flex items-center justify-center">
                 <div 
                   className="bg-white shadow-xl relative"
                   style={{
                     // Scale down the paper size for preview
                     width: PAPER_SIZES[paperSize].width * 0.25,
                     height: PAPER_SIZES[paperSize].height * 0.25,
                     padding: 40 * 0.25, // Scaled margin
                   }}
                 >
                    <div className="flex flex-wrap gap-[10px]" style={{ gap: 40 * 0.25 }}>
                      {Array.from({ length: copies }).map((_, i) => (
                        <div 
                          key={i} 
                          style={{ 
                            padding: strokeWidth * 0.25, 
                            backgroundColor: photoStroke,
                            width: (PRESET_SIZES[selectedSize].width * 0.25) + (strokeWidth * 0.25 * 2),
                            height: (PRESET_SIZES[selectedSize].height * 0.25) + (strokeWidth * 0.25 * 2),
                          }}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img 
                            src={croppedImage} 
                            alt="Passport" 
                            style={{
                              width: "100%",
                              height: "100%",
                              display: "block"
                            }}
                          />
                        </div>
                      ))}
                    </div>
                 </div>
               </div>
            </Card>
          )}
        </div>

        {/* Sidebar Controls */}
        <div className="space-y-6">

          {/* Step specific settings */}
          {(currentStep === "upload" || currentStep === "ai_process" || currentStep === "crop") && (
            <Card className="glass">
              <CardHeader>
                <CardTitle>Photo Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label>Format / Size</Label>
                  <div className="grid gap-2">
                    {Object.entries(PRESET_SIZES).map(([key, size]) => (
                      <div 
                        key={key}
                        onClick={() => setSelectedSize(key as keyof typeof PRESET_SIZES)}
                        className={`p-3 rounded-lg border cursor-pointer transition-all ${
                          selectedSize === key 
                            ? "border-primary bg-primary/10" 
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <p className="font-medium text-sm">{size.name}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Background Color</Label>
                  <div className="flex flex-wrap gap-3">
                    {BG_COLORS.map((color) => (
                      <button
                        key={color.id}
                        onClick={() => setBgColor(color.value)}
                        className={`w-10 h-10 rounded-full border-2 transition-transform ${
                          bgColor === color.value ? "border-primary scale-110 shadow-lg" : "border-transparent border-border/50 hover:scale-105"
                        }`}
                        style={{ backgroundColor: color.value }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === "export" && (
            <Card className="glass">
              <CardHeader>
                <CardTitle>Print Layout</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Number of Copies</Label>
                  <Input 
                    type="number" 
                    value={copies} 
                    onChange={(e) => setCopies(Number(e.target.value))}
                    min={1} max={30}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Paper Size</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(PAPER_SIZES).map(([key]) => (
                      <div 
                        key={key}
                        onClick={() => setPaperSize(key as keyof typeof PAPER_SIZES)}
                        className={`p-2 text-center rounded border cursor-pointer text-sm ${
                          paperSize === key ? "border-primary bg-primary/10" : "border-border"
                        }`}
                      >
                        {key}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Photo Stroke (Border)</Label>
                  <div className="flex items-center gap-2">
                    <input 
                      type="color" 
                      value={photoStroke} 
                      onChange={(e) => setPhotoStroke(e.target.value)} 
                      className="h-8 w-8 rounded border"
                    />
                    <Input 
                      type="number" 
                      value={strokeWidth} 
                      onChange={(e) => setStrokeWidth(Number(e.target.value))} 
                      min={0} max={10} className="w-16 h-8"
                    />
                    <span className="text-xs text-muted-foreground">px</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-3 pt-4 border-t border-border/40">
                <Button className="w-full h-10" onClick={handleDownloadSingle} variant="outline">
                  <Download className="mr-2 h-4 w-4" /> Download Single
                </Button>
                <Button className="w-full h-12" onClick={handleDownloadSheet} size="lg">
                  <Printer className="mr-2 h-5 w-5" /> Export Print Sheet
                </Button>
                <Button variant="ghost" onClick={() => {
                  setOriginalImage(null);
                  setProcessedImage(null);
                  setCroppedImage(null);
                  setEnhanced(false);
                  setCurrentStep("upload");
                }} className="w-full mt-2 text-xs">
                  Start Over
                </Button>
              </CardFooter>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
