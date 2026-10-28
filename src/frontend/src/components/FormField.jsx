export default function FormField({ id, label, erro, dica, className, ...inputProps }) {
  const idErro = `${id}-erro`;
  const idDica = `${id}-dica`;
  const descritoPor = [erro ? idErro : null, dica && !erro ? idDica : null].filter(Boolean).join(" ") || undefined;

  return (
    <div className={["campo", erro ? "campo--invalido" : "", className ?? ""].filter(Boolean).join(" ")}>
      <label htmlFor={id} className="campo__rotulo">
        {label}
      </label>
      <input id={id} className="campo__entrada" aria-invalid={erro ? true : undefined} aria-describedby={descritoPor} {...inputProps} />
      {dica && !erro && (
        <p id={idDica} className="campo__dica">
          {dica}
        </p>
      )}
      {erro && (
        <p id={idErro} className="campo__erro" role="alert">
          {erro}
        </p>
      )}
    </div>
  );
}
