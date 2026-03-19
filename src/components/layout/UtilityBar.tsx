import Container from "@/components/ui/Container";
import { Clock, MapPin, Mail } from "lucide-react";

export default function UtilityBar() {
  return (
    <div className="bg-brand-accent border-b border-gray-200 py-2 hidden md:block">
      <Container>
        <div className="flex items-center justify-between text-xs text-text-light uppercase tracking-wide">
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>Monday to Thursday, Afternoon &amp; Early Evening</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            <span>Malvern, Worcestershire or Online Countrywide</span>
          </div>
          <div className="flex items-center gap-1">
            <Mail className="w-3 h-3" />
            <a href="mailto:loraine.dryden@gmail.com" className="hover:text-teal transition-colors">
              loraine.dryden@gmail.com
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
}
