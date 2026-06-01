import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'your_service_id';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'your_template_id';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'your_public_key';

emailjs.init(PUBLIC_KEY);

export default function CtaSection({ showToast }) {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', company: '', need: '', message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const phoneRegex = /^[0-9+\-\s()]{7,20}$/;
    if (!phoneRegex.test(formData.phone)) {
        showToast('Please enter a valid phone number', 'error');
        return;
    }

    if (
      !SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY ||
      SERVICE_ID.includes('your_') || TEMPLATE_ID.includes('your_') || PUBLIC_KEY.includes('your_')
    ) {
      showToast('EmailJS is not configured. Please set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY.', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        reply_to: formData.email,
        phone: formData.phone,
        company: formData.company,
        need: formData.need,
        message: formData.message
      };

      const result = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams);
      console.log('EmailJS send result:', result);

      showToast('Our Team will reach out to you', 'success');
      setFormData({ name: '', email: '', phone: '', company: '', need: '', message: '' });
    } catch (error) {
      console.error('EmailJS error:', error);
      showToast('Something went wrong while sending your message. Please check the console for details.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="cta-section" id="contact">
        <div className="container">
            <div className="cta-box glass-card reveal">
                <div className="cta-content">
                    <h2>Let's Build Your <span className="magenta">Future Team</span></h2>
                    <p>Stop losing talent to slow processes. Partner with HuntlyHR and gain an unfair advantage in the talent market.</p>
                    <form className="contact-form" id="consultation-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <input type="text" name="name" id="c-name" placeholder="Full Name" required value={formData.name} onChange={handleChange} />
                            <input type="email" name="email" id="c-email" placeholder="Work Email" required value={formData.email} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <input type="tel" name="phone" id="c-phone" placeholder="Phone Number" required value={formData.phone} onChange={handleChange} />
                            <input type="text" name="company" id="c-company" placeholder="Company Name" required value={formData.company} onChange={handleChange} />
                        </div>
                        <select name="need" id="c-need" value={formData.need} onChange={handleChange}>
                            <option value="">Select Primary Need</option>
                            <option value="Executive Search">Executive Search</option>
                            <option value="Permanent Hiring">Permanent Hiring</option>
                            <option value="RPO Services">RPO Services</option>
                        </select>
                        <textarea name="message" id="c-message" placeholder="Message / Requirements" rows="4" 
                                  style={{ width: '100%', padding: '1rem', marginBottom: '1rem', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '8px', background: 'rgba(255, 255, 255, 0.05)', color: 'var(--c-white)', fontFamily: 'inherit', resize: 'vertical' }}
                                  value={formData.message} onChange={handleChange}></textarea>
                        <button type="submit" id="submit-btn" className="btn btn-primary btn-block" disabled={isSubmitting} style={{ opacity: isSubmitting ? 0.7 : 1 }}>
                            {isSubmitting ? 'Submitting...' : 'Book Strategic Consultation'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>
  );
}
