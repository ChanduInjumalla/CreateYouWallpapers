import './Field.css';

/** A labelled form control. Pass the input, select or textarea as the child. */
export default function Field({ label, error, children }) {
  return (
    <label className={`field ${error ? 'field--error' : ''}`}>
      <span className="field__label">{label}</span>
      {children}
      {error && <span className="field__error" role="alert">{error}</span>}
    </label>
  );
}

export function FormSuccess({ title, children }) {
  return (
    <div className="form-success" role="status">
      <h3>{title}</h3>
      {children}
    </div>
  );
}
