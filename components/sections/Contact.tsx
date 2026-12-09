'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { FiUser, FiPhone, FiMail, FiFileText, FiEdit2 } from 'react-icons/fi';
import { FaGraduationCap, FaPaperPlane } from 'react-icons/fa';
import { ContactData } from '@/types/templates.types';

interface ContactProps {
  data?: ContactData;
}

export function Contact({ data }: ContactProps) {
  const router = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  if (!data) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setName('');
    setPhone('');
    setEmail('');
    setSubject('');
    setMessage('');
    router.push('/thank-you');
  };

  return (
    <section
      id="contact"
      className="w-full py-10 lg:py-14 bg-[var(--color-bg-main)] border-t border-[var(--color-border)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-primary)]">
            <FaGraduationCap className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
            <span>{data.eyebrow}</span>
          </span>

          <h2 className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug text-[var(--color-heading)]">
            {data.titleWhite}{' '}
            <span className="text-[var(--color-accent)]">{data.titleAccent}</span>{' '}
            <span>{data.titleEnd}</span>
          </h2>
        </div>

        <div className="rounded-2xl bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-sm">
            <Image
              src={data.image}
              alt={data.imageAlt}
              fill
              unoptimized
              className="object-cover object-center"
            />
          </div>

          <div className="lg:col-span-7 flex">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="w-full rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <FiUser className="w-4 h-4 text-[var(--color-primary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={data.namePlaceholder}
                      required
                      className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-main)] pl-10 pr-4 py-3 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)]"
                    />
                  </div>

                  <div className="relative">
                    <FiPhone className="w-4 h-4 text-[var(--color-primary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={data.phonePlaceholder}
                      className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-main)] pl-10 pr-4 py-3 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <FiMail className="w-4 h-4 text-[var(--color-primary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={data.emailPlaceholder}
                      required
                      className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-main)] pl-10 pr-4 py-3 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)]"
                    />
                  </div>

                  <div className="relative">
                    <FiFileText className="w-4 h-4 text-[var(--color-primary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={data.subjectPlaceholder}
                      className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-main)] pl-10 pr-4 py-3 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)]"
                    />
                  </div>
                </div>

                <div className="relative">
                  <FiEdit2 className="w-4 h-4 text-[var(--color-primary)] absolute left-3.5 top-3.5" />
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={data.messagePlaceholder}
                    required
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-main)] pl-10 pr-4 py-3 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)] resize-none"
                  />
                </div>
              </div>

              {status === 'success' && (
                <p className="rounded-lg bg-[var(--color-primary-soft)] border border-[var(--color-primary)]/30 px-4 py-2.5 text-sm font-medium text-[var(--color-primary-dark)]">
                  {data.successMessage}
                </p>
              )}

              {status === 'error' && (
                <p className="rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-sm font-medium text-red-700">
                  {data.errorMessage}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--color-accent)] hover:opacity-90 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-opacity cursor-pointer"
              >
                <FaPaperPlane className="w-4 h-4" />
                <span>{data.submitLabel}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
