export default function Button({
  variante = "primario",
  carregando = false,
  largura = "auto",
  disabled,
  className,
  children,
  ...rest
}) {
  const classes = ["botao", `botao--${variante}`, largura === "total" ? "botao--total" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={classes} disabled={disabled || carregando} aria-busy={carregando || undefined} {...rest}>
      {carregando ? "Aguarde…" : children}
    </button>
  );
}
