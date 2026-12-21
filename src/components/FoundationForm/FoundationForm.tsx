import { forwardRef, useId, type FormEvent, type FormHTMLAttributes, type ReactNode } from 'react';
import { Button } from '../Button/Button';
import css from './FoundationForm.module.css';

type Kind = 'text' | 'email' | 'date' | 'tel' | 'textarea' | 'select' | 'radio' | 'file';
interface Field { name: string; label: string; kind: Kind; placeholder?: string; optional?: boolean; choices?: string[]; accept?: string; hint?: string }
const pdfJpeg = 'application/pdf,image/jpeg';
const pdfHint = '*Allowed file types: PDF, JPEG. Maximum file size: 5MB.';

/** Labels and placeholders as written in Figma. `name` is the key in FormData. */
const groups: { title: string; fields: Field[] }[] = [
  { title: 'Personal Details', fields: [
    { name: 'email', label: 'Email', kind: 'email', placeholder: 'Please enter your email' },
    { name: 'fullName', label: 'Full Name', kind: 'text', placeholder: 'Enter your full name' },
    { name: 'guardianName', label: 'Parent’s or Guardian’s Name', kind: 'text', placeholder: 'Enter your Parent’s or Guardian’s name' },
    { name: 'dateOfBirth', label: 'Date of Birth', kind: 'date' },
    { name: 'gender', label: 'Gender', kind: 'radio', choices: ['Male', 'Female'] },
    { name: 'mobile', label: 'Mobile No.', kind: 'tel' },
    { name: 'maritalStatus', label: 'Marital Status', kind: 'select', placeholder: 'Choose one', optional: true },
  ] },
  { title: 'Address Details', fields: [
    { name: 'localAddress', label: 'Local Address', kind: 'textarea', placeholder: 'Please enter your Local address' },
    { name: 'permanentAddress', label: 'Permanent Address', kind: 'textarea', placeholder: 'Enter your permanent address' },
    { name: 'state', label: 'State', kind: 'select', placeholder: 'Select State' },
    { name: 'city', label: 'Preferred City', kind: 'select', placeholder: 'Select City' },
  ] },
  { title: 'Education Details', fields: [
    { name: 'qualification', label: 'Qualification', kind: 'select', placeholder: 'Choose one' },
    { name: 'studying', label: 'Are you currently studying?', kind: 'radio', choices: ['Yes', 'No'] },
    { name: 'collegeName', label: 'College Name (Name of the college the student is currently studying in or last attended)', kind: 'text' },
    { name: 'familyIncome', label: 'Annual Family Income (as per Income Certificate)', kind: 'select', placeholder: '*Amount in INR' },
  ] },
  { title: 'Documentation Details', fields: [
    { name: 'source', label: 'Source of Information -ITEP(Please mention the name of the college/person and specify whether the reference is an alumnus or a current student, etc.)', kind: 'text' },
    { name: 'documents', label: 'Please Upload your Documents in PDF or JPEG Format – 12th Marksheet and Latest Year Passout Marksheet, Aadhar Card, Father’s Aadhar Card, Samagra ID', kind: 'file', accept: pdfJpeg, hint: pdfHint },
    { name: 'photo', label: 'Please upload your passport size photo', kind: 'file', hint: '*Allowed file types: Any. Maximum file size: 1MB.' },
    { name: 'incomeCertificate', label: 'Please Upload Your Father’s Income Certificate in PDF or JPEG Format', kind: 'file', accept: pdfJpeg, hint: pdfHint },
  ] },
];

export interface FoundationFormProps extends Omit<FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> {
  /** Choices for the select fields, keyed by field name. Figma does not list them. */
  options?: Partial<Record<'maritalStatus' | 'state' | 'city' | 'qualification' | 'familyIncome', string[]>>;
  logo?: ReactNode;
  submitLabel?: string;
  /** Receives the values. Sending and storing them, and checking file size and type, is the app's job. */
  onSubmit?: (data: FormData) => void;
}
/** Figma "Form" on the Foundation page (ITEP application). */
export const FoundationForm = forwardRef<HTMLFormElement, FoundationFormProps>(function FoundationForm({ options = {}, logo, submitLabel = 'Submit', onSubmit, className = '', ...rest }, ref) {
  const uid = useId();
  const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); onSubmit?.(new FormData(e.currentTarget)); };
  const control = (f: Field, id: string) => {
    const common = { id, name: f.name, required: !f.optional, className: css.input };
    if (f.kind === 'textarea') return <textarea {...common} rows={2} placeholder={f.placeholder} />;
    if (f.kind === 'select') return (
      <select {...common} defaultValue="">
        <option value="" disabled={!f.optional}>{f.placeholder}</option>
        {(options[f.name as keyof typeof options] ?? []).map((o) => <option key={o}>{o}</option>)}
      </select>
    );
    if (f.kind === 'file') return <input {...common} className={css.file} type="file" accept={f.accept} aria-describedby={`${id}-h`} />;
    return <input {...common} type={f.kind} placeholder={f.placeholder} />;
  };
  return (
    <form ref={ref} className={`${css.root} ${className}`} onSubmit={submit} {...rest}>
      <div className={css.inner}>
        <div className={css.logo}>{logo ?? <p>InfoBeans <span>Foundation</span></p>}</div>
        {groups.map((g) => (
          <section key={g.title} className={css.group} aria-labelledby={`${uid}-${g.title}`}>
            <h2 id={`${uid}-${g.title}`} className={css.heading}>{g.title}</h2>
            <div className={css.fields}>
              {g.fields.map((f) => {
                const id = `${uid}-${f.name}`;
                const star = f.optional ? '' : ' *';
                if (f.kind === 'radio') return (
                  <fieldset key={f.name} className={css.radios}>
                    <legend className={css.label}>{f.label}{star}</legend>
                    {f.choices?.map((c) => <label key={c}><input type="radio" name={f.name} value={c} required /> {c}</label>)}
                  </fieldset>
                );
                return (
                  <div key={f.name} className={css.field}>
                    <label className={css.label} htmlFor={id}>{f.label}{star}</label>
                    {control(f, id)}
                    {f.hint && <span id={`${id}-h`} className={css.hint}>{f.hint}</span>}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
        <div className={css.submit}><Button type="submit">{submitLabel}</Button></div>
      </div>
    </form>
  );
});
