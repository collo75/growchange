import Container from "@/components/ui/Container";
import { Clock, MapPin, Mail } from "lucide-react";

export default function UtilityBar() {
  return (
    <div className="bg-brand-accent border-b border-gray-200 py-2 hidden md:block">
      <Container>
        <div className="flex items-center justify-between text-xs text-text-body tracking-wide">
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-teal" />
            <span>Monday to Thursday, afternoon &amp; early evening</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3 text-teal" />
            <span>Malvern, Worcestershire or online countrywide</span>
          </div>
          <div className="flex items-center gap-1">
            <Mail className="w-3 h-3 text-teal" />
            <a href="mailto:loraine.dryden@gmail.com" className="hover:text-teal transition-colors">
              loraine.dryden@gmail.com
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
}
