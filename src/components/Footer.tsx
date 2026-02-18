import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from "lucide-react";
import { useWebSettings } from "@/context/WebSettingsContext";

const Footer = () => {
  const { settings } = useWebSettings();

  return (
    <footer className="mt-12 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="mb-3 text-xl font-display">{settings.footerName}</h3>
            <p className="text-sm opacity-70">Delivery: ~{settings.deliveryTime}</p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-3 font-bold">Contact</h4>
            <div className="space-y-2 text-sm opacity-70">
              {settings.footerContactNumber && (
                <p className="flex items-center gap-2"><Phone className="h-4 w-4" /> {settings.footerContactNumber}</p>
              )}
              {settings.footerEmail && (
                <p className="flex items-center gap-2"><Mail className="h-4 w-4" /> {settings.footerEmail}</p>
              )}
            </div>
          </div>

          {/* Locations */}
          {settings.footerLocations.length > 0 && (
            <div>
              <h4 className="mb-3 font-bold">Locations</h4>
              <div className="space-y-2 text-sm opacity-70">
                {settings.footerLocations.map((loc, i) => (
                  <p key={i} className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0" /> {loc.address}, {loc.city}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Opening Hours */}
          {Object.keys(settings.openingHours).length > 0 && (
            <div>
              <h4 className="mb-3 font-bold">Opening Hours</h4>
              <div className="space-y-1 text-sm opacity-70">
                {Object.entries(settings.openingHours).map(([day, hours]) => (
                  <p key={day} className="flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0" />
                    <span className="capitalize">{day}:</span> {hours}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 border-t border-background/20 pt-6 text-center text-sm opacity-50">
          © {new Date().getFullYear()} {settings.footerName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
