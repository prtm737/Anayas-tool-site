import Link from "next/link";
import { ArrowRight, FileImage, Image as ImageIcon, FileText, Settings, ShieldCheck, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const tools = [
    {
      title: "Passport Photo Maker",
      description: "Auto-remove background, format to standard sizes (India, US, UK), and generate print-ready layouts.",
      icon: Scissors,
      href: "/passport-maker",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Image to PDF",
      description: "Convert single or multiple images into a high-quality PDF document instantly.",
      icon: FileText,
      href: "/tools/image-to-pdf",
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      title: "Image Compressor",
      description: "Reduce file size of your JPEGs and PNGs without losing visual quality.",
      icon: FileImage,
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
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative px-4 pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="container mx-auto max-w-6xl text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            Next-Gen Digital Services <br className="hidden md:block" /> for Everyone
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Professional document formatting, automated passport photos, and essential digital tools right at your fingertips. No installation required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/passport-maker">
              <Button size="lg" className="h-12 px-8 rounded-full text-base font-semibold w-full sm:w-auto shadow-lg shadow-primary/25">
                Passport Maker <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/tools">
              <Button size="lg" variant="outline" className="h-12 px-8 rounded-full text-base font-semibold w-full sm:w-auto bg-background/50 backdrop-blur-sm">
                Explore All Tools
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Background Decorative Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
      </section>

      {/* Tools Section */}
      <section className="py-24 bg-card/30 backdrop-blur-sm border-t border-border/50 relative z-20">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Our Premium Tools</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Everything you need to process documents and images, running securely on your device.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.map((tool, index) => (
              <Link key={index} href={tool.href} className="group h-full">
                <Card className="h-full bg-card/60 backdrop-blur-xl border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${tool.bgColor}`}>
                      <tool.icon className={`h-6 w-6 ${tool.color}`} />
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {tool.title}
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
      </section>

      {/* Features/Trust Section */}
      <section className="py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <ShieldCheck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">100% Secure</h3>
              <p className="text-muted-foreground">All processing happens on your device. We never store your sensitive documents or photos.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                <Settings className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Automated AI</h3>
              <p className="text-muted-foreground">Powered by advanced client-side AI to automatically remove backgrounds and align faces.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mb-6">
                <FileImage className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Print Ready</h3>
              <p className="text-muted-foreground">Generate high-quality 4x6 or A4 sheets ready to be printed directly from your browser.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 bg-background/95">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© {new Date().getFullYear()} Anaya&apos;s Store & Cyber Cafe. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
