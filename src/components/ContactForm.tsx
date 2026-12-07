'use client';

import React, { useState } from 'react';
import { Send, CheckCircle, ShieldCheck, AlertCircle } from 'lucide-react';
import { COMPANY } from '@/data/company';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? 'adfb0f11-231c-44c8-ba72-372e3ae6b221';
const GOOGLE_SHEET_SCRIPT_URL =
  process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL ??
  'https://script.google.com/macros/s/AKfycbxx2tbewtZAR2wBYiIah-TTUF64_1nQUkuOufHAh4mITPsEGWHg9Jja2SLEGasc_czm-w/exec';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: 'Website Development',
    budget: '',
    message: ''
  });

  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (botcheck) return;

    setStatus('submitting');
    setErrorMessage('');

    const inquiryPayload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      company: formData.company.trim() || 'Not specified',
      phone: formData.phone.trim(),
      service: formData.service,
      budget: formData.budget.trim() || 'Not specified',
      message: formData.message.trim(),
    };

    try {
      const web3Promise = fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Project Inquiry from ${inquiryPayload.name} — Tech22Blocks`,
          from_name: 'Tech22Blocks Website Contact Form',
          ...inquiryPayload,
          botcheck: false,
        }),
      });

      const sheetPromise = GOOGLE_SHEET_SCRIPT_URL
        ? fetch(GOOGLE_SHEET_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            // text/plain avoids CORS preflight OPTIONS requests rejected by Google Apps Script
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              ...inquiryPayload,
              submittedAt: new Date().toISOString(),
              source: 'Tech22Blocks Website Contact Form',
            }),
          }).catch(() => null)
        : Promise.resolve(null);

      const [response] = await Promise.all([web3Promise, sheetPromise]);
      const result = await response.json();

      if (response.ok && result.success) {
        setStatus('submitted');
      } else {
        setStatus('error');
        setErrorMessage(
          result.message || 'Unable to submit your inquiry right now. Please try again shortly.'
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage(
        `Unable to reach the submission service. Please try again or email us at ${COMPANY.email}.`
      );
    }
  };

  return (
    <div className="bg-[var(--surface)] rounded-2xl sm:rounded-3xl border border-[var(--border)] p-4 sm:p-8 lg:p-10 shadow-lg text-[var(--text-primary)] transition-colors duration-200">
      <div className="mb-4 sm:mb-6">
        <h3 className="text-lg sm:text-2xl font-extrabold text-[var(--text-primary)] font-display">
          Tell Us About Your Project
        </h3>
        <p className="text-xs text-[var(--text-muted)] mt-1">
          Fill in the details below to receive a direct response from our engineering leadership.
        </p>
      </div>

      {status === 'submitted' ? (
        <div className="py-10 text-center space-y-4">
          <div className="w-14 h-14 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30 shadow-md">
            <CheckCircle className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-[var(--text-primary)] tracking-tight font-display">Inquiry Received</h3>
          <p className="text-[var(--text-muted)] max-w-md mx-auto text-xs sm:text-sm leading-relaxed font-normal">
            Thank you for reaching out to Tech22Blocks. Director &amp; CEO Shivasai Adepu and our technical engineering desk will review your inquiry and follow up directly within 24 business hours.
          </p>
          <div className="pt-3">
            <button
              onClick={() => {
                setStatus('idle');
                setErrorMessage('');
                setFormData({
                  name: '',
                  email: '',
                  company: '',
                  phone: '',
                  service: 'Website Development',
                  budget: '',
                  message: ''
                });
              }}
              className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--accent)] hover:underline transition-colors cursor-pointer"
            >
              Submit another project inquiry &rarr;
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-5">
          {/* Web3Forms Honeypot Anti-Spam Protection */}
          <input
            type="checkbox"
            name="botcheck"
            checked={botcheck}
            onChange={(e) => setBotcheck(e.target.checked)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] mb-1.5 font-semibold">
                Your Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Rahul Sharma"
                className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all placeholder:text-[var(--text-muted)]/60"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] mb-1.5 font-semibold">
                Work Email <span className="text-rose-500">*</span>
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="name@company.com"
                className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all placeholder:text-[var(--text-muted)]/60"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {/* Company */}
            <div>
              <label htmlFor="company" className="block text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] mb-1.5 font-semibold">
                Company / Organization
              </label>
              <input
                id="company"
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="e.g. Acme Enterprises"
                className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all placeholder:text-[var(--text-muted)]/60"
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] mb-1.5 font-semibold">
                Phone Number <span className="text-rose-500">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all placeholder:text-[var(--text-muted)]/60"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {/* Service Selector */}
            <div>
              <label htmlFor="service" className="block text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] mb-1.5 font-semibold">
                Area of Interest / Service
              </label>
              <select
                id="service"
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent)] transition-all cursor-pointer"
              >
                <option value="Website Development">Website Development</option>
                <option value="Mobile Applications">Mobile Application (iOS &amp; Android)</option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="Custom Software">Custom Software</option>
                <option value="IT Consulting & Advisory">IT Consulting &amp; Advisory</option>
                <option value="Web 3.0">Web 3.0</option>
                <option value="Digital Marketing & SEO / GEO">Digital Marketing &amp; SEO / GEO</option>
                <option value="VoiSage AI Product">VoiSage AI (Proprietary Voice Product)</option>
                <option value="Other">Other Custom Engagement</option>
              </select>
            </div>

            {/* Budget Input (Not Mandatory) */}
            <div>
              <label htmlFor="budget" className="block text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] mb-1.5 font-semibold">
                Estimated Budget
              </label>
              <input
                id="budget"
                type="text"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                placeholder="e.g. 2,50,000 or 5,000 USD"
                className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all placeholder:text-[var(--text-muted)]/60"
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] mb-1.5 font-semibold">
              Project Brief or Technical Objectives <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell us about your project requirements, architectural challenges, or targeted timeline..."
              className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all placeholder:text-[var(--text-muted)]/60 leading-relaxed"
            />
          </div>

          {/* Submission Error Feedback */}
          {status === 'error' && errorMessage && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs sm:text-sm leading-relaxed"
            >
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Submit CTA */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full flex items-center justify-center px-6 py-3.5 sm:py-4 rounded-xl text-xs font-mono font-semibold uppercase tracking-wider text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] shadow-md transition-all duration-200 cursor-pointer disabled:opacity-70 group"
            >
              {status === 'submitting' ? (
                <span>Transmitting Project Brief...</span>
              ) : (
                <>
                  <span>Schedule Architectural Consultation</span>
                  <Send className="w-3.5 h-3.5 ml-2 transition-transform duration-200 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-[var(--text-muted)] pt-1 text-center">
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent)] flex-shrink-0" />
            <span>Strict privacy. Mutual NDAs executed prior to codebase review.</span>
          </div>
        </form>
      )}
    </div>
  );
}
