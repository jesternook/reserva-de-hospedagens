import { Routes, Route } from 'react-router-dom'
import AuthProvider from './auth/AuthProvider.jsx'
import { RequireAuth, SomenteVisitante } from './auth/RouteGuards.jsx'
import Layout from './components/Layout.jsx'
import Cadastro from './pages/Cadastro.jsx'
import Conta from './pages/Conta/Conta.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import GestaoHospedagens from './pages/GestaoHospedagens.jsx'
import NotFound from './pages/NotFound.jsx'
import HospedagemDetalhes from './pages/Hospedagem/HospedagemDetalhes.jsx'

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route element={<SomenteVisitante />}>
          <Route
            path="/hospedagens/:id"
            element={<HospedagemDetalhes />}
        />
            <Route path="login" element={<Login />} />
            <Route path="cadastro" element={<Cadastro />} />
          </Route>
          <Route element={<RequireAuth />}>
            <Route path="conta" element={<Conta />} />
            <Route path="gestao-hospedagens" element={<GestaoHospedagens />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default App
