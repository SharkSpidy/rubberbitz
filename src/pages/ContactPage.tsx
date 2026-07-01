import { FormEvent, useState } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="contact-page">
      <Breadcrumbs crumbs={[{ label: 'Contact' }]} />
      <div className="category-page__header">
        <h1>Contact Us</h1>
        <p>Get a custom quote, ask about stock, or talk to our team about your project.</p>
      </div>

      <div className="contact-layout">
        <div className="contact-info">
          <div className="contact-info__item">
            <MapPin size={20} strokeWidth={1.75} />
            <div>
              <h3>Visit Us</h3>
              <p>12 Victoria Street, Petone<br />Lower Hutt 5012, Wellington<br />New Zealand</p>
            </div>
          </div>
          <div className="contact-info__item">
            <Phone size={20} strokeWidth={1.75} />
            <div>
              <h3>Call Us</h3>
              <p><a href="tel:+64275683748">+64 27 568 3748</a></p>
            </div>
          </div>
          <div className="contact-info__item">
            <Mail size={20} strokeWidth={1.75} />
            <div>
              <h3>Email Us</h3>
              <p><a href="mailto:info@rubberbitsnz.com">info@rubberbitsnz.com</a></p>
            </div>
          </div>
          <div className="contact-info__item">
            <Clock size={20} strokeWidth={1.75} />
            <div>
              <h3>Hours</h3>
              <p>Mon–Fri: 8:00am – 5:00pm<br />Sat–Sun: Closed</p>
            </div>
          </div>
        </div>

        <div className="contact-form-wrap">
          {sent ? (
            <div className="contact-success">
              <h2>Message Sent</h2>
              <p>Thanks for getting in touch — our team will respond within one business day.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row form-row--split">
                <label>
                  Name
                  <input type="text" required />
                </label>
                <label>
                  Phone
                  <input type="tel" />
                </label>
              </div>
              <div className="form-row">
                <label>
                  Email
                  <input type="email" required />
                </label>
              </div>
              <div className="form-row">
                <label>
                  Subject
                  <select required defaultValue="">
                    <option value="" disabled>Select a topic</option>
                    <option>Product Enquiry</option>
                    <option>Custom Cutting / Fabrication</option>
                    <option>Trade Account</option>
                    <option>Bulk / Wholesale Order</option>
                    <option>Other</option>
                  </select>
                </label>
              </div>
              <div className="form-row">
                <label>
                  Message
                  <textarea rows={6} required placeholder="Tell us what you need..." />
                </label>
              </div>
              <button type="submit" className="btn btn--primary btn--lg">Send Message</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
