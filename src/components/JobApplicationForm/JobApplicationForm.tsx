import { forwardRef, useState, type FormHTMLAttributes } from 'react';
import { Button } from '../Button/Button';
import { TextField } from '../TextField/TextField';
import css from './JobApplicationForm.module.css';

/** Labels and placeholders as written in Figma. `name` is the key in FormData. */
const fields = [
  { name: 'firstName', label: 'First Name', placeholder: 'First Name', autoComplete: 'given-name' },
  { name: 'lastName', label: 'Last Name', placeholder: 'Last Name', autoComplete: 'family-name' },
  { name: 'email', label: 'Email', placeholder: 'Your email address', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Phone Number', placeholder: 'Phone Number', type: 'tel', autoComplete: 'tel' },
  { name: 'experienceYears', label: 'Experience in Years', placeholder: 'Years', type: 'number', min: 0 },
  { name: 'experienceMonths', label: 'Experience in Months', placeholder: 'Months', type: 'number', min: 0 },
  { name: 'currentCtc', label: 'Current CTC (Annually)', placeholder: 'Current CTC' },
  { name: 'expectedCtc', label: 'Expected CTC (Annually)', placeholder: 'Expected CTC' },
  { name: 'currentLocation', label: 'Current Location', placeholder: 'Current Location' },
  { name: 'noticePeriod', label: 'Notice Period', placeholder: 'Notice Period' },
];

export interface JobApplicationFormProps extends FormHTMLAttributes<HTMLFormElement> {
  /** Turns "Privacy Policy" in the consent line into a link. */
  privacyHref?: string;
  submitLabel?: string;
  /** "stacked" is the 390px Figma frame, "columns" the 800px desktop one. */
  layout?: 'stacked' | 'columns';
}
/** Figma "Job Application Form". Uncontrolled: read values from FormData in `onSubmit`. File size and type limits must be checked by the app or server. */
export const JobApplicationForm = forwardRef<HTMLFormElement, JobApplicationFormProps>(function JobApplicationForm({ privacyHref, submitLabel = 'Submit', layout = 'stacked', className = '', onReset, ...rest }, ref) {
  const [fileName, setFileName] = useState('');
  const columns = layout === 'columns';
  return (
    <form ref={ref} className={`${css.root} ${columns ? css.columns : ''} ${className}`} onReset={(e) => { setFileName(''); onReset?.(e); }} {...rest}>
      <div className={css.fields}>
        {fields.map((field) => <TextField key={field.name} className={css.field} required {...field} />)}
      </div>
      <label className={css.upload}>
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M18 9C18 10.95 17.54 12.84 16.68 14.4C16.63 14.49 16.57 14.56 16.51 14.61C16.44 14.67 16.36 14.7 16.28 14.72C16.21 14.73 16.13 14.73 16.05 14.7C15.97 14.67 15.9 14.63 15.84 14.56C15.78 14.5 15.72 14.42 15.68 14.32C15.64 14.23 15.62 14.13 15.61 14.02C15.59 13.92 15.6 13.81 15.62 13.7C15.64 13.6 15.67 13.5 15.72 13.42C16.42 12.14 16.8 10.59 16.8 9C16.8 7.04 16.23 5.17 15.22 3.79C14.21 2.41 12.83 1.63 11.4 1.63C9.97 1.63 8.59 2.41 7.58 3.79C6.57 5.17 6 7.04 6 9C6 9.22 5.94 9.42 5.83 9.58C5.71 9.73 5.56 9.82 5.4 9.82C5.24 9.82 5.09 9.73 4.98 9.58C4.86 9.42 4.8 9.22 4.8 9C4.8 8.17 4.88 7.35 5.05 6.56C4.97 6.54 4.88 6.54 4.8 6.54C3.85 6.54 2.93 7.06 2.26 7.98C1.58 8.9 1.2 10.15 1.2 11.45C1.2 12.76 1.58 14 2.26 14.93C2.93 15.85 3.85 16.36 4.8 16.36H6.6C6.76 16.36 6.91 16.45 7.02 16.6C7.14 16.76 7.2 16.96 7.2 17.18C7.2 17.4 7.14 17.61 7.02 17.76C6.91 17.91 6.76 18 6.6 18H4.8C4.14 18 3.49 17.81 2.88 17.46C2.28 17.1 1.73 16.57 1.28 15.91C0.84 15.25 0.49 14.47 0.27 13.63C0.05 12.78 -0.04 11.87 0.01 10.98C0.06 10.08 0.24 9.2 0.55 8.41C0.86 7.61 1.28 6.91 1.8 6.35C2.31 5.78 2.91 5.37 3.54 5.14C4.18 4.9 4.84 4.85 5.5 4.98C6.16 3.16 7.26 1.71 8.6 0.85C9.95 -0.01 11.47 -0.23 12.92 0.24C14.36 0.71 15.65 1.82 16.57 3.41C17.5 5 18 6.97 18 9ZM11.22 8.42C11.17 8.34 11.1 8.28 11.03 8.24C10.96 8.2 10.88 8.18 10.8 8.18C10.72 8.18 10.64 8.2 10.57 8.24C10.5 8.28 10.43 8.34 10.38 8.42L7.98 11.69C7.92 11.77 7.88 11.86 7.85 11.96C7.82 12.06 7.8 12.16 7.8 12.27C7.8 12.38 7.82 12.49 7.85 12.59C7.88 12.68 7.92 12.77 7.98 12.85C8.09 13 8.24 13.09 8.4 13.09C8.48 13.09 8.56 13.07 8.63 13.03C8.7 12.99 8.77 12.93 8.83 12.85L10.2 10.97V17.18C10.2 17.4 10.26 17.61 10.38 17.76C10.49 17.91 10.64 18 10.8 18C10.96 18 11.11 17.91 11.22 17.76C11.34 17.61 11.4 17.4 11.4 17.18V10.97L12.78 12.85C12.83 12.93 12.9 12.99 12.97 13.03C13.04 13.07 13.12 13.09 13.2 13.09C13.28 13.09 13.36 13.07 13.43 13.03C13.5 12.99 13.57 12.93 13.62 12.85C13.68 12.77 13.72 12.68 13.75 12.59C13.79 12.49 13.8 12.38 13.8 12.27C13.8 12.16 13.79 12.06 13.75 11.96C13.72 11.86 13.68 11.77 13.62 11.69L11.22 8.42Z" /></svg>
        <span className={css.uploadText}>{fileName || 'Upload Your resume'}</span>
        <input type="file" name="resume" className={css.file} accept=".pdf,.doc,.docx,.ppt,.pptx,.zip,image/*" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')} />
      </label>
      <div className={css.disclaimer}>
        <p className={css.hint}>{columns ? 'Max File size: 5 MB, File can be PDF, DOC, DOCX, PPT, PPTX, IMAGE or ZIP' : 'Max File size: 5 MB. PDF, DOC, DOCX, PPT, PPTX, IMAGE or ZIP'}</p>
        <p className={css.consent}>InfoBeans collects the information you provide for the sole purpose of considering your interest in employment with InfoBeans. For further information{columns ? ' on how InfoBeans processes the personal data you submit here' : ''}, please read our {privacyHref ? <a href={privacyHref}>Privacy Policy</a> : 'Privacy Policy'}.</p>
      </div>
      <div className={css.submit}><Button type="submit" className={css.button}>{submitLabel}</Button></div>
    </form>
  );
});
