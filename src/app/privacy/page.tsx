import { Shield, Lock, EyeOff } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="container max-w-4xl py-12 px-4 mx-auto min-h-[calc(100vh-4rem)]">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-4 text-primary">Privacy Policy</h1>
        <p className="text-xl text-muted-foreground">
          How Anaya&apos;s Super App protects your data.
        </p>
      </div>

      <div className="space-y-12">
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-primary/20 p-2 rounded-lg">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-2xl font-semibold">1. Client-Side Processing</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            The vast majority of our tools, including the image compressors and format converters, operate entirely within your browser. This means your files are <strong>never uploaded to our servers</strong>. All processing happens on your local device, ensuring maximum privacy and security.
          </p>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-accent/20 p-2 rounded-lg">
              <Lock className="h-6 w-6 text-accent" />
            </div>
            <h2 className="text-2xl font-semibold">2. API Integrations</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Certain advanced AI tools (like the Passport Photo background removal) require a third-party API key (e.g., Remove.bg). When you provide an API key, it is stored locally in your browser&apos;s memory/storage and used solely to communicate directly with the respective third-party service. We do not intercept, store, or log your API keys or the images you process using them.
          </p>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-500/20 p-2 rounded-lg">
              <EyeOff className="h-6 w-6 text-blue-500" />
            </div>
            <h2 className="text-2xl font-semibold">3. Data Collection</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            We do not collect personal information, usage metrics, or file data without your explicit consent. Anaya&apos;s Super App is designed to be a utility tool that respects user boundaries. Any analytics we might collect in the future will be strictly anonymized and opt-in only.
          </p>
        </section>
      </div>
    </div>
  );
}
