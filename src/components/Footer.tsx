import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from "lucide-react";
import { restaurantSettings } from "@/data/restaurant";

const Footer = () => {
  const s = restaurantSettings;

  return (
    <footer className="mt-12 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="mb-3 text-xl font-display">{s.name}</h3>
            <p className="text-sm opacity-70">{s.tagline}</p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-3 font-bold">Contact</h4>
            <div className="space-y-2 text-sm opacity-70">
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {s.address}</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4" /> {s.phone}</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4" /> {s.email}</p>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="mb-3 font-bold">Opening Hours</h4>
            <div className="space-y-2 text-sm opacity-70">
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4" /> {s.openTime} - {s.closeTime}
              </p>
              <p>Delivery: ~{s.deliveryTime}</p>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-3 font-bold">Follow Us</h4>
            <div className="flex gap-3">
              <a href={s.socialLinks.facebook} className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 transition hover:bg-background/20">
                <Facebook className="h-5 w-5" />
              </a>
              <a href={s.socialLinks.instagram} className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 transition hover:bg-background/20">
                <Instagram className="h-5 w-5" />
              </a>
              <a href={s.socialLinks.twitter} className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 transition hover:bg-background/20">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-background/20 pt-6 text-center text-sm opacity-50">
          {s.footerText}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
