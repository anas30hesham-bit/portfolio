import { useState } from 'react';
import { useReveal } from '@/hooks/useReveal';
import { supabase } from '@/lib/supabase';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const projectTypes = [
  'سكني',
  'تجاري',
  'تصميم داخلي',
  'حدائق ومساحات خارجية',
  'استشارة',
  'أخرى',
];

type Status = 'idle' | 'loading' | 'success' | 'error';

export function Contact() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    project_type: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error');
      setErrorMsg('يرجى تعبئة الاسم والبريد الإلكتروني والرسالة.');
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!emailOk) {
      setStatus('error');
      setErrorMsg('يرجى إدخال بريد إلكتروني صحيح.');
      return;
    }

    setStatus('loading');
    setErrorMsg('');
    try {
      const { error } = await supabase.from('contact_messages').insert({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || null,
        project_type: form.project_type || null,
        message: form.message.trim(),
      });
      if (error) throw error;
      setStatus('success');
      setForm({ name: '', email: '', phone: '', project_type: '', message: '' });
    } catch {
      setStatus('error');
      setErrorMsg('حدث خطأ أثناء الإرسال. حاول مرة أخرى لاحقًا.');
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-sand-50">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className={`max-w-2xl mb-14 reveal ${visible ? 'is-visible' : ''}`}>
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-accent-500" />
            <span className="text-accent-600 text-sm tracking-widest uppercase font-medium">
              تواصل
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-ink-900 leading-tight text-balance">
            لنحوّل فكرتك إلى مشروع حقيقي
          </h2>
          <p className="mt-5 text-ink-600 leading-relaxed text-lg">
            املأ النموذج وسأتواصل معك خلال 24 ساعة لمناقشة مشروعك والاستفسارات.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Info side */}
          <div className="lg:col-span-2 space-y-6">
            <ContactInfo
              icon={MapPin}
              title="العنوان"
              lines={['حي الملقا، طريق الملك فهد', 'الرياض، السعودية']}
            />
            <ContactInfo
              icon={Phone}
              title="الهاتف"
              lines={['+966 50 123 4567']}
            />
            <ContactInfo
              icon={Mail}
              title="البريد الإلكتروني"
              lines={['mohamed@saleh-arch.com']}
            />
            <ContactInfo
              icon={Clock}
              title="ساعات العمل"
              lines={['الأحد - الخميس: 9ص - 6م', 'الجمعة - السبت: بالموعد']}
            />
          </div>

          {/* Form side */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-sm shadow-xl shadow-ink-900/5 p-8 md:p-10 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="الاسم الكامل" name="name" required>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="اكتب اسمك"
                    className="form-input"
                  />
                </Field>
                <Field label="البريد الإلكتروني" name="email" required>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="name@example.com"
                    className="form-input"
                  />
                </Field>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="رقم الهاتف" name="phone">
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+966 ..."
                    className="form-input"
                  />
                </Field>
                <Field label="نوع المشروع" name="project_type">
                  <select
                    name="project_type"
                    value={form.project_type}
                    onChange={handleChange}
                    className="form-input"
                  >
                    <option value="">اختر النوع</option>
                    {projectTypes.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label="رسالتك" name="message" required>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="اكتب تفاصيل مشروعك أو استفسارك..."
                  className="form-input resize-none"
                />
              </Field>

              {/* Status messages */}
              {status === 'error' && (
                <div className="flex items-start gap-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-sm p-4">
                  <AlertCircle size={18} className="shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}
              {status === 'success' && (
                <div className="flex items-start gap-3 text-sm text-green-700 bg-green-50 border border-green-200 rounded-sm p-4">
                  <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                  <span>
                    تم إرسال رسالتك بنجاح. سأتواصل معك في أقرب وقت. شكرًا لك!
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="group inline-flex items-center justify-center gap-3 w-full sm:w-auto bg-ink-900 hover:bg-ink-800 disabled:opacity-60 disabled:cursor-not-allowed text-ink-50 font-bold px-8 py-4 rounded-sm transition-all duration-300"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    جاري الإرسال...
                  </>
                ) : (
                  <>
                    إرسال الرسالة
                    <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactInfo({
  icon: Icon,
  title,
  lines,
}: {
  icon: typeof MapPin;
  title: string;
  lines: string[];
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="grid place-items-center w-12 h-12 rounded-sm bg-ink-900 text-accent-300 shrink-0">
        <Icon size={22} strokeWidth={1.5} />
      </span>
      <div>
        <h3 className="text-sm font-bold text-ink-900 mb-1">{title}</h3>
        {lines.map((l) => (
          <p key={l} className="text-ink-600 text-sm leading-relaxed">
            {l}
          </p>
        ))}
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  required,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={name} className="block">
      <span className="block text-sm font-medium text-ink-700 mb-2">
        {label} {required && <span className="text-accent-600">*</span>}
      </span>
      {children}
    </label>
  );
}
