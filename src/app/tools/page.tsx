import Link from "next/link";
import { FileImage, Image as ImageIcon, FileText, Settings, ArrowRight, Camera, FileDigit, ScanFace } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ToolsDashboard() {
  const tools = [
    {
      title: "Image to PDF",
      description: "Convert single or multiple images into a high-quality PDF document instantly.",
      icon: FileText,
      href: "/tools/image-to-pdf",
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      title: "PDF to Image",
      description: "Extract images from PDF files or convert entire PDF pages into high-resolution JPGs.",
      icon: FileImage,
      href: "/tools/pdf-to-image",
      color: "text-rose-500",
      bgColor: "bg-rose-500/10",
    },
    {
      title: "Image Compressor",
      description: "Reduce file size of your JPEGs and PNGs without losing visual quality.",
      icon: Settings,
      href: "/tools/compressor",
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
    },
    {
      title: "Format Converter",
      description: "Convert images between JPG, PNG, WEBP, and more with just one click.",
      icon: ImageIcon,
      href: "/tools/converter",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      title: "Document Scanner",
      description: "Use your webcam or mobile camera to scan and automatically straighten documents.",
      icon: Camera,
      href: "/tools/scanner",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "PAN Card Formatter",
      description: "Automatically resize and align photos and signatures to match PAN card application requirements.",
      icon: FileDigit,
      href: "/tools/pan-formatter",
      color: "text-indigo-500",
      bgColor: "bg-indigo-500/10",
    },
    {
      title: "Online Apply Portal",
      description: "Quick links and auto-fill templates for common government and job applications.",
      icon: ScanFace,
      href: "/tools/online-apply",
      color: "text-cyan-500",
      bgColor: "bg-cyan-500/10",
    }
  ];

  return (
    <div className="container max-w-6xl py-12 px-4 mx-auto min-h-[calc(100vh-4rem)]">
      <div className="mb-12 text-center md:text-left">
        <h1 className="text-4xl font-bold tracking-tight mb-4 text-primary">Cyber Cafe Tools Menu</h1>
        <p className="text-xl text-muted-foreground max-w-2xl">
          A comprehensive suite of tools for document and image processing. All tools run locally on your device for maximum privacy and speed.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool, index) => (
          <Link key={index} href={tool.href} className="group">
            <Card className="h-full glass hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative overflow-hidden">
              <CardHeader>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${tool.bgColor}`}>
                  <tool.icon className={`h-6 w-6 ${tool.color}`} />
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors flex items-center gap-2">
                  {tool.title}
                  <ArrowRight className="h-4 w-4 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all text-primary" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-muted-foreground/80">
                  {tool.description}
                </CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
