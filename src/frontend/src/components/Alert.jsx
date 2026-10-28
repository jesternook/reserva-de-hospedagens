export default function Alert({ tipo, children }) {
  return (
    <div className={`alerta alerta--${tipo}`} role={tipo === "erro" ? "alert" : "status"}>
      {children}
    </div>
  );
}
