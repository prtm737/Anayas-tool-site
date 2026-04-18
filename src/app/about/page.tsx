import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function About() {
  return (
    <div className="container max-w-4xl py-12 px-4 mx-auto min-h-[calc(100vh-4rem)]">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-4 text-primary">About Anaya&apos;s Store & Cyber Cafe</h1>
        <p className="text-xl text-muted-foreground">
          Your one-stop destination for digital services, printing, and more.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="glass">
          <CardHeader>
            <CardTitle className="text-2xl">Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-start gap-4">
              <MapPin className="h-6 w-6 text-primary mt-1" />
              <div>
                <h4 className="font-semibold">Location</h4>
                <p className="text-muted-foreground">Professor Colony, Azara, Guwahati-17</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="h-6 w-6 text-primary mt-1" />
              <div>
                <h4 className="font-semibold">Phone</h4>
                <p className="text-muted-foreground">+91 69009 21879</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="h-6 w-6 text-primary mt-1" />
              <div>
                <h4 className="font-semibold">Email</h4>
                <p className="text-muted-foreground">prtmtechie@gmail.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4 border-t border-border/50 pt-4 mt-2">
              <div className="bg-primary/20 text-primary px-3 py-1 rounded-md font-bold text-sm">
                CSC ID: 327147170012
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader>
            <CardTitle className="text-2xl">Business Hours</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/50 pb-2">
              <span className="font-medium flex items-center gap-2"><Clock className="h-4 w-4 text-muted-foreground" /> Monday - Friday</span>
              <span className="text-muted-foreground">9:00 AM - 8:00 PM</span>
            </div>
            <div className="flex items-center justify-between border-b border-border/50 pb-2">
              <span className="font-medium flex items-center gap-2"><Clock className="h-4 w-4 text-muted-foreground" /> Saturday</span>
              <span className="text-muted-foreground">10:00 AM - 6:00 PM</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium flex items-center gap-2"><Clock className="h-4 w-4 text-muted-foreground" /> Sunday</span>
              <span className="text-red-500 font-medium">Closed</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
        <h2 className="text-2xl font-bold mb-6 text-center">Our Services</h2>
        <div className="flex flex-wrap gap-3 justify-center mb-6">
          {["Xerox", "Print", "Stationery", "Gift Items", "Pan Card", "Lamination", "Photo Frame", "Online Apply", "Passport"].map((service) => (
            <span key={service} className="px-4 py-2 bg-background rounded-full border border-border shadow-sm font-medium">
              {service}
            </span>
          ))}
        </div>
        <p className="text-muted-foreground max-w-2xl mx-auto text-center">
          Beyond our digital tools, we offer a wide range of physical services including high-quality printing, lamination, and more. Visit us in-store for all your documentation needs.
        </p>
      </div>
    </div>
  );
}
