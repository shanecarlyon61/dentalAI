import Link from 'next/link';
import { useTranslation } from 'next-i18next';
import { Stethoscope, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const { t } = useTranslation('common');

  return (
    <footer className="bg-muted/30 border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-primary-foreground" />
              </div>
              DentalAI
            </Link>
            <p className="text-sm text-muted-foreground">
              Revolutionizing dental diagnosis with advanced AI technology.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/how-it-works" className="block text-sm text-muted-foreground hover:text-primary">
                How It Works
              </Link>
              <Link href="/plans" className="block text-sm text-muted-foreground hover:text-primary">
                Plans & Pricing
              </Link>
              <Link href="/use-cases" className="block text-sm text-muted-foreground hover:text-primary">
                Use Cases
              </Link>
              <Link href="/blog" className="block text-sm text-muted-foreground hover:text-primary">
                Blog
              </Link>
            </div>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-semibold">Support</h3>
            <div className="space-y-2">
              <Link href="/support" className="block text-sm text-muted-foreground hover:text-primary">
                Help Center
              </Link>
              <Link href="/faq" className="block text-sm text-muted-foreground hover:text-primary">
                FAQ
              </Link>
              <Link href="/contact" className="block text-sm text-muted-foreground hover:text-primary">
                Contact Us
              </Link>
              <Link href="/legal" className="block text-sm text-muted-foreground hover:text-primary">
                Legal
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold">Contact</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                info@dentalai.com
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                +1 (555) 123-4567
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Santiago, Chile
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 DentalAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}