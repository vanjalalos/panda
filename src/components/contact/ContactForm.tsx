"use client"
import React, { useState } from "react";
import HoneypotField from "@/components/common/HoneypotField";
import { HONEYPOT_FIELD, readHoneypot } from "@/utils/honeypot";

// Koristi se na stranicama "Kontakt" i "Česta pitanja"
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const honeypot = readHoneypot(e.currentTarget);

    if (!formData.email.trim() && !formData.phone.trim()) {
      setSubmitStatus({ type: 'error', message: 'Unesite telefon ili email, da bismo Vam mogli odgovoriti.' });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, [HONEYPOT_FIELD]: honeypot }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus({ type: 'success', message: result.message });
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
      } else {
        setSubmitStatus({ type: 'error', message: result.message });
      }
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'Greška pri slanju poruke. Molimo pokušajte ponovo.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form id="contact-form" onSubmit={handleSubmit}>
      <HoneypotField />
      <div className="row">
        <div className="col-xxl-6 col-xl-6 col-lg-6 mb-20">
          <input 
            type="text" 
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Vaše ime" 
          />
        </div>
        <div className="col-xxl-6 col-xl-6 col-lg-6 mb-20">
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Email adresa" 
          />
        </div>
        <div className="col-xxl-6 col-xl-6 col-lg-6 mb-20">
          <input 
            type="text" 
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="Telefon" 
          />
        </div>
        <div className="col-xxl-6 col-xl-6 col-lg-6 mb-20">
          <input 
            type="text" 
            name="subject"
            value={formData.subject}
            onChange={handleInputChange}
            placeholder="Predmet" 
          />
        </div>
        <div className="col-xxl-12 col-xl-12 col-lg-12 mb-20">
          <textarea 
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            placeholder="Napišite poruku"
            required
          ></textarea>
        </div>
        <div className="col-xxl-12 col-xl-12 mb-20">
          {submitStatus.type && (
            <div className={`alert ${submitStatus.type === 'success' ? 'alert-success' : 'alert-danger'} mb-20`}>
              {submitStatus.message}
            </div>
          )}
          <button 
            type="submit" 
            className="theme-btn border-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Slanje...' : 'Pošalji poruku'}
          </button>
        </div>
      </div>
    </form>
  );
};

export default ContactForm;
