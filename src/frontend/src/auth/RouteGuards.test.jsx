import { screen } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { RequireAuth, SomenteVisitante } from "./RouteGuards";
import { renderizar } from "../test/utils";

const rotas = (
  <Routes>
    <Route path="/" element={<p>home</p>} />
    <Route path="/login" element={<p>login</p>} />
    <Route element={<SomenteVisitante />}>
      <Route path="/cadastro" element={<p>cadastro</p>} />
    </Route>
    <Route element={<RequireAuth />}>
      <Route path="/conta" element={<p>conta privada</p>} />
    </Route>
  </Routes>
);

describe("RequireAuth", () => {
  it("redireciona visitante para o login", () => {
    renderizar(rotas, { rota: "/conta" });
    expect(screen.getByText("login")).toBeInTheDocument();
    expect(screen.queryByText("conta privada")).not.toBeInTheDocument();
  });

  it("renderiza a rota privada para usuário autenticado", () => {
    renderizar(rotas, { rota: "/conta", autenticado: true });
    expect(screen.getByText("conta privada")).toBeInTheDocument();
  });
});

describe("SomenteVisitante", () => {
  it("mostra a rota de visitante para quem não está logado", () => {
    renderizar(rotas, { rota: "/cadastro" });
    expect(screen.getByText("cadastro")).toBeInTheDocument();
  });

  it("manda usuário autenticado para a home", () => {
    renderizar(rotas, { rota: "/cadastro", autenticado: true });
    expect(screen.getByText("home")).toBeInTheDocument();
  });
});
