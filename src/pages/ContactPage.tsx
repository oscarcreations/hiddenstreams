import React, { useState } from 'react';
import { BRAND, SOCIAL_LINKS } from '../data/brand';

const CONTACT_CATEGORIES = [
  'General enquiries',
  'Guest invitations',
  'Sponsorship',
  'Partnerships',
  'Media collaborations',
] as const;

interface FormValues {
  name: string;
  email: string;
  category: (typeof CONTACT_CATEGORIES)[number];
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const ContactPage: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    category: 'General enquiries',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'validated' | 'error'>('idle');
  const [preparedMailto, setPreparedMailto] = useState('');

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim()) nextErrors.name = 'Please enter your name.';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (data.message.trim().length < 12) {
      nextErrors.message = 'Please enter a message of at least 12 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      return;
    }

    setErrors({});
    const subject = `[Hidden Streams — ${values.category}] Enquiry from ${values.name.trim()}`;
    const body = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\nCategory: ${values.category}\n\n${values.message.trim()}`;
    setPreparedMailto(
      `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        body
      )}`
    );
    setStatus('validated');
  };

  return (
    <>
      <section className="texture-bg-2 pt-120 pb-60">
        <div className="container">
          <span className="d-inline-flex align-items-center gap-2 fs-sm fw-semibold tcp-1 mb-3 text-uppercase">
            <i className="ti ti-mail" aria-hidden="true" />
            Contact Hidden Streams
          </span>
          <h1 className="display-three fw-bold mb-4">Start a conversation with us.</h1>
          <p className="fs-lg tcn-30" style={{ maxWidth: '58ch' }}>
            Reach out for general enquiries, guest invitations, sponsorship,
            partnerships, and media collaborations.
          </p>
        </div>
      </section>

      <section className="texture-bg-1 pt-60 pb-120">
        <div className="container">
          <div className="row g-8 align-items-start">
            <div className="col-lg-5 d-grid gap-6">
              <div className="bgc-2 p-8 rounded-4 hs-hover-card">
                <span className="fs-xs tcp-1 text-uppercase fw-semibold d-block mb-2">
                  Official Email
                </span>
                <h2 className="fs-three fw-semibold mb-3">Direct Enquiries Desk</h2>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="fs-lg tcp-1 fw-medium d-inline-flex align-items-center gap-2 text-break"
                >
                  <i className="ti ti-mail" aria-hidden="true" />
                  <span>{BRAND.email}</span>
                </a>
                <p className="fs-sm tcn-40 mt-3 mb-0">
                  {BRAND.location} • {BRAND.channelStats.youtubeHandle}
                </p>
              </div>

              <div className="bgc-2 p-8 rounded-4 hs-hover-card">
                <h3 className="fs-four fw-semibold mb-4">Enquiry Categories</h3>
                <div className="d-flex flex-wrap gap-2">
                  {CONTACT_CATEGORIES.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setValues((prev) => ({ ...prev, category }))}
                      className={
                        values.category === category ? 'bttn-1' : 'tag-btn fs-sm'
                      }
                      style={
                        values.category === category
                          ? { padding: '8px 18px' }
                          : { padding: '8px 18px' }
                      }
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bgc-2 p-8 rounded-4 hs-hover-card">
                <h3 className="fs-four fw-semibold mb-4">Official Channels</h3>
                <div className="d-flex flex-wrap gap-3">
                  {SOCIAL_LINKS.map((s) => (
                    <a
                      key={s.id}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tag-btn fs-sm"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="bgc-2 p-xxl-10 p-6 rounded-4 hs-hover-card">
                <h2 className="fs-three fw-semibold mb-2">Prepare an Enquiry</h2>
                <p className="fs-base tcn-40 mb-6">
                  Fill out the form below to validate your message and open it directly to{' '}
                  <span className="tcp-1">{BRAND.email}</span>.
                </p>

                <form onSubmit={handleSubmit} noValidate className="d-grid gap-5">
                  <div>
                    <label htmlFor="contact-name" className="fs-sm fw-medium mb-2 d-block">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      className="hs-input"
                      placeholder="Your name"
                      value={values.name}
                      onChange={(e) => setValues({ ...values, name: e.target.value })}
                    />
                    {errors.name && (
                      <p className="fs-xs tc-danger mt-2">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="fs-sm fw-medium mb-2 d-block">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      className="hs-input"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(e) => setValues({ ...values, email: e.target.value })}
                    />
                    {errors.email && (
                      <p className="fs-xs tc-danger mt-2">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-category"
                      className="fs-sm fw-medium mb-2 d-block"
                    >
                      Enquiry Category
                    </label>
                    <select
                      id="contact-category"
                      className="hs-select"
                      value={values.category}
                      onChange={(e) =>
                        setValues({
                          ...values,
                          category: e.target.value as FormValues['category'],
                        })
                      }
                    >
                      {CONTACT_CATEGORIES.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="fs-sm fw-medium mb-2 d-block"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      className="hs-textarea"
                      placeholder="Share your message, guest recommendation, or sponsorship enquiry..."
                      value={values.message}
                      onChange={(e) => setValues({ ...values, message: e.target.value })}
                    />
                    {errors.message && (
                      <p className="fs-xs tc-danger mt-2">{errors.message}</p>
                    )}
                  </div>

                  <div>
                    <button type="submit" className="bttn-1">
                      <span className="fw-semibold">Prepare Enquiry</span>
                      <span className="icon icon-right">
                        <i className="ti ti-arrow-right" aria-hidden="true" />
                      </span>
                    </button>
                  </div>

                  {status === 'error' && (
                    <p role="alert" className="fs-sm tc-danger mb-0">
                      Please fix the highlighted fields above before continuing.
                    </p>
                  )}

                  {status === 'validated' && (
                    <div
                      role="status"
                      className="p-5 rounded-4 bgc-3"
                      style={{ border: '1px solid rgb(var(--primary-1))' }}
                    >
                      <p className="fs-sm tcn-10 mb-4">
                        Your enquiry has been formatted. Because this frontend does not run
                        a mail backend, click below to send it in your email app to{' '}
                        <strong className="tcp-1">{BRAND.email}</strong>.
                      </p>
                      <a href={preparedMailto} className="bttn-1">
                        <span className="fw-semibold">Open in Email App</span>
                        <span className="icon icon-right">
                          <i className="ti ti-arrow-up-right" aria-hidden="true" />
                        </span>
                      </a>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
