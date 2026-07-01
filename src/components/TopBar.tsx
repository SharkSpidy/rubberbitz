import { Phone, Mail, Truck } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar__inner">
        <div className="topbar__contact">
          <a href="tel:+64275683748" className="topbar__link">
            <Phone size={13} strokeWidth={2} />
            <span>+64 27 568 3748</span>
          </a>
          <a href="mailto:info@rubberbitsnz.com" className="topbar__link">
            <Mail size={13} strokeWidth={2} />
            <span>info@rubberbitsnz.com</span>
          </a>
        </div>
        <div className="topbar__notice">
          <Truck size={13} strokeWidth={2} />
          <span>Trade &amp; Bulk Orders Welcome — Servicing NZ for 45+ Years</span>
        </div>
      </div>
    </div>
  );
}
