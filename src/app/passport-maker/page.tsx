import dynamic from "next/dynamic";
import { Scissors } from "lucide-react";

// Dynamically import the tool with ssr disabled to avoid onnxruntime-node issues during SSR
const PassportTool = dynamic(() => import("./passport-tool"), {
  ssr: false,
  loading: () => (
    <div className="container max-w-6xl py-32 px-4 mx-auto flex flex-col items-center justify-center min-h-[60vh]">
      <Scissors className="h-12 w-12 text-primary animate-pulse mb-6" />
      <h2 className="text-2xl font-semibold mb-2">Loading Passport Maker...</h2>
      <p className="text-muted-foreground text-center max-w-md">
        Initializing client-side AI models for background removal. This ensures your photos never leave your device.
      </p>
    </div>
  ),
});

export default function Page() {
  return <PassportTool />;
}
