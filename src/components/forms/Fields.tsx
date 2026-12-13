import { forwardRef, useId } from 'react';
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import type { FieldError } from 'react-hook-form';
import { AlertCircle, Mail, MessageCircle, Info, CheckCircle2, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { siteConfig } from '../../config/site';
import { company } from '../../data/company';
import type { Channel } from '../../hooks/useEnquiry';

interface WrapProps {
  label: string;
  error?: FieldError;
  hint?: string;
  optional?: boolean;
  className?: string;
  children: (ids: { id: string; describedBy?: string }) => ReactNode;
}

export function FieldWrap({ label, error, hint, optional, className = '', children }: WrapProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;
  const describedBy = [hintId, errId].filter(Boolean).join(' ') || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
        {optional ? <span className="ml-1 font-normal text-muted">(optional)</span> : <span aria-hidden="true" className="ml-0.5 text-red-700">*</span>}
      </label>
      {children({ id, describedBy })}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errId} className="field-error">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {error.message}
        </p>
      )}
    </div>
  );
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: FieldError; hint?: string; optional?: boolean; wrapClass?: string };

export const TextField = forwardRef<HTMLInputElement, InputProps>(function TextField(
  { label, error, hint, optional, wrapClass, ...rest },
  ref,
) {
  return (
    <FieldWrap label={label} error={error} hint={hint} optional={optional} className={wrapClass}>
      {({ id, describedBy }) => (
        <input
          ref={ref}
          id={id}
          className="field"
          aria-invalid={error ? true : undefined}
          aria-required={optional ? undefined : true}
          aria-describedby={describedBy}
          {...rest}
        />
      )}
    </FieldWrap>
  );
});

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & { label: string; error?: FieldError; options: readonly string[]; placeholder: string; wrapClass?: string };

export const SelectField = forwardRef<HTMLSelectElement, SelectProps>(function SelectField(
  { label, error, options, placeholder, wrapClass, ...rest },
  ref,
) {
  return (
    <FieldWrap label={label} error={error} className={wrapClass}>
      {({ id, describedBy }) => (
        <div className="relative">
          <select
            ref={ref}
            id={id}
            className="field appearance-none pr-10"
            aria-invalid={error ? true : undefined}
            aria-required
            aria-describedby={describedBy}
            {...rest}
          >
            <option value="">{placeholder}</option>
            {options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted" />
        </div>
      )}
    </FieldWrap>
  );
});

type AreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; error?: FieldError; wrapClass?: string };

export const TextAreaField = forwardRef<HTMLTextAreaElement, AreaProps>(function TextAreaField(
  { label, error, wrapClass, ...rest },
  ref,
) {
  return (
    <FieldWrap label={label} error={error} className={wrapClass}>
      {({ id, describedBy }) => (
        <textarea
          ref={ref}
          id={id}
          rows={4}
          className="field min-h-28 resize-y"
          aria-invalid={error ? true : undefined}
          aria-required
          aria-describedby={describedBy}
          {...rest}
        />
      )}
    </FieldWrap>
  );
});

export const ConsentField = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & { error?: FieldError }>(function ConsentField(
  { error, ...rest },
  ref,
) {
  const id = useId();
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          ref={ref}
          id={id}
          type="checkbox"
          className="mt-1 size-5 shrink-0 cursor-pointer rounded border-line accent-forest"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-err` : undefined}
          {...rest}
        />
        <label htmlFor={id} className="cursor-pointer text-sm leading-relaxed text-ink/85">
          I agree that {company.shortName} may use these details to respond to my enquiry. I have read the{' '}
          <Link to="/privacy-policy" className="font-semibold text-leaf underline underline-offset-2 hover:text-forest">
            Privacy Policy
          </Link>
          .
        </label>
      </div>
      {error && (
        <p id={`${id}-err`} className="field-error">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {error.message}
        </p>
      )}
    </div>
  );
});

/** The two send buttons plus a clear, honest note on how sending works. */
export function SendActions({ onChoose, opened, disabled }: { onChoose: (c: Channel) => void; opened: Channel | null; disabled?: boolean }) {
  const waEnabled = siteConfig.whatsapp.enabled;
  const noteId = useId();
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <Button
          type="submit"
          variant="whatsapp"
          size="lg"
          disabled={!waEnabled || disabled}
          onClick={() => onChoose('whatsapp')}
          aria-describedby={!waEnabled ? noteId : undefined}
        >
          <MessageCircle className="size-5" aria-hidden="true" />
          Send via WhatsApp
        </Button>
        <Button type="submit" variant="primary" size="lg" disabled={disabled} onClick={() => onChoose('email')}>
          <Mail className="size-5" aria-hidden="true" />
          Send via Email
        </Button>
      </div>
      {!waEnabled && (
        <p id={noteId} className="text-sm text-muted">
          WhatsApp enquiries will be available soon. Please use email for now.
        </p>
      )}
      <div role="status" aria-live="polite">
        {opened ? (
          <p className="flex gap-2.5 rounded-[var(--radius-sm)] border border-leaf/25 bg-leaf-50 p-3.5 text-sm text-forest">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>
              Your message is ready in {opened === 'whatsapp' ? 'WhatsApp' : 'your email app'}. Please review it and press{' '}
              <strong>Send</strong> there. It has not been sent yet. If nothing opened,{' '}
              {opened === 'email' ? (
                <>
                  email us directly at <a className="font-semibold underline" href={`mailto:${company.email}`}>{company.email}</a>.
                </>
              ) : (
                'check that WhatsApp is installed or try email instead.'
              )}
            </span>
          </p>
        ) : (
          <p className="flex gap-2.5 text-sm text-muted">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>
              This form does not send or store anything by itself. It opens WhatsApp or your email app with your details filled in, and you press Send there.
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
