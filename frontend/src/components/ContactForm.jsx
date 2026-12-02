import { useRef, useState } from 'react'
import { AlertCircle } from 'lucide-react'
import { CONTACT_PAGE_CONTENT } from '../data/portfolioContent'

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validateFields(values) {
  const errors = {}
  const fullName = values.fullName.trim()
  const email = values.email.trim()
  const subject = values.subject.trim()
  const message = values.message.trim()

  if (!fullName) {
    errors.fullName = 'Please enter your full name.'
  } else if (fullName.length < 2) {
    errors.fullName = 'Please enter at least 2 characters.'
  }

  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!subject) {
    errors.subject = 'Please enter a subject for your message.'
  } else if (subject.length < 3) {
    errors.subject = 'Please enter a subject of at least 3 characters.'
  }

  if (!message) {
    errors.message = 'Please enter your message.'
  } else if (message.length < 15) {
    errors.message = 'Please provide at least 15 characters for context.'
  }

  return errors
}

/*
 * TODO: Complete production form submission integration.
 * Section: Contact - ContactForm
 * Pending: Configure the approved form submission provider or backend API endpoint, wire async fetch/error handling inside handleSubmit, and set CONTACT_PAGE_CONTENT.form.deliveryConfigured = true.
 * Current implementation: Frontend validation and accessible error/status handling only; hidden from ContactWorkspace while deliveryConfigured is false.
 */
export default function ContactForm() {
  const { eyebrow, heading, deliveryConfigured } = CONTACT_PAGE_CONTENT.form

  const [values, setValues] = useState(INITIAL_VALUES)
  const [touched, setTouched] = useState({})
  const [errors, setErrors] = useState({})
  const [submissionState, setSubmissionState] = useState('idle')

  const fieldRefs = {
    fullName: useRef(null),
    email: useRef(null),
    subject: useRef(null),
    message: useRef(null),
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)
    setSubmissionState('idle')

    if (touched[name]) {
      const nextErrors = validateFields(nextValues)
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }))
    }
  }

  const handleBlur = (event) => {
    const { name } = event.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const nextErrors = validateFields(values)
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const validationErrors = validateFields(values)
    setTouched({
      fullName: true,
      email: true,
      subject: true,
      message: true,
    })
    setErrors(validationErrors)

    const firstInvalidField = ['fullName', 'email', 'subject', 'message'].find(
      (field) => Boolean(validationErrors[field]),
    )

    if (firstInvalidField) {
      setSubmissionState('idle')
      fieldRefs[firstInvalidField]?.current?.focus()
      return
    }

    if (!deliveryConfigured) {
      /*
       * TODO: Replace with actual API submission call when backend/service is approved.
       * Preserved notice: 'Validation Complete — Delivery Service Not Yet Configured'
       */
      return
    }

    setSubmissionState('submitted')
  }

  const handleReset = () => {
    setValues(INITIAL_VALUES)
    setTouched({})
    setErrors({})
    setSubmissionState('idle')
  }

  const inputBaseClass =
    'mt-2 block w-full rounded-[2px] border bg-porcelain px-4 py-3 text-[0.9375rem] text-charcoal placeholder:text-charcoal/45 transition-colors duration-200 focus:bg-pure focus:outline-none focus:ring-1'

  const getFieldBorderClass = (fieldName) =>
    touched[fieldName] && errors[fieldName]
      ? 'border-terracotta focus:border-terracotta focus:ring-terracotta'
      : 'border-border-muted focus:border-teal focus:ring-teal'

  return (
    <div className="border border-border-muted border-t-2 border-t-gold bg-pure p-7 sm:p-10">
      <div>
        <p className="text-[11px] font-semibold tracking-[0.18em] text-teal uppercase">
          {eyebrow}
        </p>
        <h2 className="mt-2 font-serif text-3xl leading-tight font-medium text-heritage">
          {heading}
        </h2>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          {/* Full Name */}
          <div>
            <label
              htmlFor="contact-full-name"
              className="block text-xs font-semibold tracking-[0.14em] text-heritage uppercase"
            >
              Full Name <span className="text-terracotta" aria-hidden="true">*</span>
              <span className="sr-only"> (required)</span>
            </label>
            <input
              ref={fieldRefs.fullName}
              id="contact-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Your full name"
              aria-required="true"
              aria-invalid={Boolean(touched.fullName && errors.fullName)}
              aria-describedby={
                touched.fullName && errors.fullName ? 'contact-full-name-error' : undefined
              }
              className={`${inputBaseClass} ${getFieldBorderClass('fullName')}`}
            />
            {touched.fullName && errors.fullName && (
              <p
                id="contact-full-name-error"
                role="alert"
                className="mt-2 flex items-center gap-1.5 text-xs font-medium text-heritage"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          {/* Email Address */}
          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-semibold tracking-[0.14em] text-heritage uppercase"
            >
              Email Address <span className="text-terracotta" aria-hidden="true">*</span>
              <span className="sr-only"> (required)</span>
            </label>
            <input
              ref={fieldRefs.email}
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="you@organization.com"
              aria-required="true"
              aria-invalid={Boolean(touched.email && errors.email)}
              aria-describedby={
                touched.email && errors.email ? 'contact-email-error' : undefined
              }
              className={`${inputBaseClass} ${getFieldBorderClass('email')}`}
            />
            {touched.email && errors.email && (
              <p
                id="contact-email-error"
                role="alert"
                className="mt-2 flex items-center gap-1.5 text-xs font-medium text-heritage"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>
        </div>

        {/* Subject */}
        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-semibold tracking-[0.14em] text-heritage uppercase"
          >
            Subject <span className="text-terracotta" aria-hidden="true">*</span>
            <span className="sr-only"> (required)</span>
          </label>
          <input
            ref={fieldRefs.subject}
            id="contact-subject"
            name="subject"
            type="text"
            required
            value={values.subject}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Topic of discussion"
            aria-required="true"
            aria-invalid={Boolean(touched.subject && errors.subject)}
            aria-describedby={
              touched.subject && errors.subject ? 'contact-subject-error' : undefined
            }
            className={`${inputBaseClass} ${getFieldBorderClass('subject')}`}
          />
          {touched.subject && errors.subject && (
            <p
              id="contact-subject-error"
              role="alert"
              className="mt-2 flex items-center gap-1.5 text-xs font-medium text-heritage"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
              <span>{errors.subject}</span>
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold tracking-[0.14em] text-heritage uppercase"
          >
            Message <span className="text-terracotta" aria-hidden="true">*</span>
            <span className="sr-only"> (required)</span>
          </label>
          <textarea
            ref={fieldRefs.message}
            id="contact-message"
            name="message"
            rows={5}
            required
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Share a brief overview of what you would like to discuss..."
            aria-required="true"
            aria-invalid={Boolean(touched.message && errors.message)}
            aria-describedby={
              touched.message && errors.message ? 'contact-message-error' : undefined
            }
            className={`${inputBaseClass} resize-y ${getFieldBorderClass('message')}`}
          />
          {touched.message && errors.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="mt-2 flex items-center gap-1.5 text-xs font-medium text-heritage"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        {submissionState === 'submitted' && (
          <div
            role="status"
            className="border border-teal/35 bg-sage px-5 py-4 text-sm leading-[1.7] text-heritage"
          >
            <p className="font-semibold text-heritage">Message Received</p>
            <p className="mt-1 text-[0.875rem] text-charcoal">
              Thank you for reaching out. I will review your note and respond thoughtfully.
            </p>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={!deliveryConfigured}
            className="inline-flex items-center justify-center rounded-[2px] border border-teal bg-teal px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-pure uppercase transition-colors duration-200 hover:border-heritage hover:bg-heritage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal disabled:cursor-not-allowed disabled:opacity-50"
          >
            Send Message
          </button>

          {(values.fullName ||
            values.email ||
            values.subject ||
            values.message ||
            Object.keys(errors).length > 0) && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center rounded-[2px] border border-border-muted bg-pure px-5 py-3.5 text-xs font-semibold tracking-[0.14em] text-charcoal uppercase transition-colors duration-200 hover:border-teal hover:text-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
            >
              Clear Form
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
