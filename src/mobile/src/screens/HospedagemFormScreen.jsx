import React, { useState, useEffect } from 'react';
import { THEME } from '../constants/theme';
import gestaoHospedagemService from '../services/gestaoHospedagemService';
import PhotoUploader from '../components/PhotoUploader';

export const HospedagemFormScreen = ({ hospedagemParaEditar, onVoltar, onSalvo }) => {
  const isEdicao = Boolean(hospedagemParaEditar);

  const [titulo, setTitulo] = useState(hospedagemParaEditar?.titulo || '');
  const [descricao, setDescricao] = useState(hospedagemParaEditar?.descricao || '');
  const [precoPorNoite, setPrecoPorNoite] = useState(hospedagemParaEditar?.precoPorNoite?.toString() || '');
  const [capacidadeHospedes, setCapacidadeHospedes] = useState(hospedagemParaEditar?.capacidadeHospedes?.toString() || '2');
  const [status, setStatus] = useState(hospedagemParaEditar?.status || 'PUBLICADO');
  
  // Endereço
  const [cep, setCep] = useState(hospedagemParaEditar?.cep || '');
  const [logradouro, setLogradouro] = useState(hospedagemParaEditar?.logradouro || '');
  const [numero, setNumero] = useState(hospedagemParaEditar?.numero || '');
  const [complemento, setComplemento] = useState(hospedagemParaEditar?.complemento || '');
  const [bairro, setBairro] = useState(hospedagemParaEditar?.bairro || '');
  const [cidade, setCidade] = useState(hospedagemParaEditar?.cidade || '');
  const [estado, setEstado] = useState(hospedagemParaEditar?.estado || 'MG');

  // Fotos
  const [fotos, setFotos] = useState(
    hospedagemParaEditar?.fotos?.map((f) => f.url) || [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
    ]
  );

  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro(null);

    if (!titulo || titulo.trim().length < 5) {
      setErro('O título deve ter no mínimo 5 caracteres.');
      return;
    }

    const valorDiaria = parseFloat(precoPorNoite);
    if (isNaN(valorDiaria) || valorDiaria <= 0) {
      setErro('O preço por noite deve ser um valor positivo.');
      return;
    }

    const capacidade = parseInt(capacidadeHospedes, 10);
    if (isNaN(capacidade) || capacidade < 1) {
      setErro('A capacidade mínima é de 1 hóspede.');
      return;
    }

    if (!isEdicao) {
      const cepLimpo = cep.replace(/\D/g, '');
      if (cepLimpo.length !== 8) {
        setErro('O CEP deve conter exatamente 8 dígitos numéricos.');
        return;
      }
      if (!logradouro || !numero || !bairro || !cidade || !estado) {
        setErro('Preencha os campos obrigatórios de endereço (Logradouro, Número, Bairro, Cidade e UF).');
        return;
      }
    }

    setCarregando(true);

    try {
      if (isEdicao) {
        await gestaoHospedagemService.atualizarHospedagem(hospedagemParaEditar.id, {
          titulo: titulo.trim(),
          descricao: descricao.trim(),
          capacidadeHospedes: capacidade,
          precoPorNoite: valorDiaria,
          status,
        });
      } else {
        await gestaoHospedagemService.criarHospedagem({
          titulo: titulo.trim(),
          descricao: descricao.trim(),
          cep: cep.replace(/\D/g, ''),
          logradouro: logradouro.trim(),
          numero: numero.trim(),
          complemento: complemento?.trim() || null,
          bairro: bairro.trim(),
          cidade: cidade.trim(),
          estado: estado.trim().toUpperCase(),
          capacidadeHospedes: capacidade,
          precoPorNoite: valorDiaria,
          fotosUrls: fotos,
        });
      }

      setCarregando(false);
      onSalvo && onSalvo();
    } catch (err) {
      setCarregando(false);
      setErro(err.message || 'Erro ao processar dados da hospedagem.');
    }
  };

  return (
    <div
      style={{
        backgroundColor: THEME.colors.background,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
      data-testid="screen-formulario-hospedagem"
    >
      {/* Header Fixo do Mobile */}
      <div
        style={{
          backgroundColor: THEME.colors.surface,
          padding: '16px 20px',
          borderBottom: `1px solid ${THEME.colors.border}`,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <button
          onClick={onVoltar}
          aria-label="Voltar"
          style={{
            background: 'none',
            border: 'none',
            fontSize: 22,
            color: THEME.colors.textMain,
            cursor: 'pointer',
            padding: 4,
          }}
        >
          ←
        </button>
        <h1 style={{ margin: 0, fontSize: 18, fontWeight: '700', color: THEME.colors.textMain }}>
          {isEdicao ? 'Editar Hospedagem' : 'Cadastrar Hospedagem'}
        </h1>
      </div>

      {/* Conteúdo do Formulário Rolável */}
      <form onSubmit={handleSubmit} style={{ padding: 16, flex: 1, maxWidth: 600, margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
        {erro && (
          <div
            style={{
              backgroundColor: THEME.colors.dangerBg,
              color: THEME.colors.danger,
              padding: 12,
              borderRadius: THEME.borderRadius.md,
              fontSize: 13,
              marginBottom: 16,
              fontWeight: '500',
            }}
          >
            {erro}
          </div>
        )}

        {/* Integração de Fotos (Câmera / Galeria) */}
        <PhotoUploader fotos={fotos} onFotosChange={setFotos} />

        {/* Seção Dados Básicos */}
        <div style={{ backgroundColor: THEME.colors.surface, borderRadius: THEME.borderRadius.xl, padding: 16, marginBottom: 16, border: `1px solid ${THEME.colors.border}` }}>
          <h2 style={{ fontSize: 15, fontWeight: '700', margin: '0 0 12px', color: THEME.colors.textMain }}>
            Informações Gerais
          </h2>

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: '600', marginBottom: 4, color: THEME.colors.textMain }}>
              Título do Anúncio *
            </label>
            <input
              type="text"
              placeholder="Ex: Chalé na Serra com Vista Panorâmica"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
              maxLength={100}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: THEME.borderRadius.md,
                border: `1px solid ${THEME.colors.border}`,
                fontSize: 14,
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: '600', marginBottom: 4, color: THEME.colors.textMain }}>
              Descrição
            </label>
            <textarea
              placeholder="Descreva as comodidades, diferenciais e ambiente..."
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              rows={3}
              maxLength={500}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: THEME.borderRadius.md,
                border: `1px solid ${THEME.colors.border}`,
                fontSize: 14,
                boxSizing: 'border-box',
                fontFamily: 'inherit',
              }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: '600', marginBottom: 4, color: THEME.colors.textMain }}>
                Diária (R$) *
              </label>
              <input
                type="number"
                step="0.01"
                placeholder="Ex: 350.00"
                value={precoPorNoite}
                onChange={(e) => setPrecoPorNoite(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: THEME.borderRadius.md,
                  border: `1px solid ${THEME.colors.border}`,
                  fontSize: 14,
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: '600', marginBottom: 4, color: THEME.colors.textMain }}>
                Capacidade (Hóspedes) *
              </label>
              <input
                type="number"
                min="1"
                value={capacidadeHospedes}
                onChange={(e) => setCapacidadeHospedes(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: THEME.borderRadius.md,
                  border: `1px solid ${THEME.colors.border}`,
                  fontSize: 14,
                  boxSizing: 'border-box',
                }}
              />
            </div>
          </div>

          {isEdicao && (
            <div style={{ marginTop: 12 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: '600', marginBottom: 4, color: THEME.colors.textMain }}>
                Status do Anúncio
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: THEME.borderRadius.md,
                  border: `1px solid ${THEME.colors.border}`,
                  fontSize: 14,
                  boxSizing: 'border-box',
                  backgroundColor: '#FFF',
                }}
              >
                <option value="PUBLICADO">PUBLICADO (Visível nas buscas)</option>
                <option value="PAUSADO">PAUSADO (Oculto temporariamente)</option>
              </select>
            </div>
          )}
        </div>

        {/* Seção Endereço (para novos cadastros) */}
        {!isEdicao && (
          <div style={{ backgroundColor: THEME.colors.surface, borderRadius: THEME.borderRadius.xl, padding: 16, marginBottom: 16, border: `1px solid ${THEME.colors.border}` }}>
            <h2 style={{ fontSize: 15, fontWeight: '700', margin: '0 0 12px', color: THEME.colors.textMain }}>
              Localização
            </h2>

            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: '600', marginBottom: 4, color: THEME.colors.textMain }}>
                CEP (8 dígitos) *
              </label>
              <input
                type="text"
                placeholder="Ex: 35400000"
                value={cep}
                onChange={(e) => setCep(e.target.value)}
                maxLength={8}
                required
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: THEME.borderRadius.md,
                  border: `1px solid ${THEME.colors.border}`,
                  fontSize: 14,
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12, marginBottom: 12 }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: '600', marginBottom: 4, color: THEME.colors.textMain }}>
                  Logradouro *
                </label>
                <input
                  type="text"
                  placeholder="Rua, Avenida, Estrada..."
                  value={logradouro}
                  onChange={(e) => setLogradouro(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: THEME.borderRadius.md,
                    border: `1px solid ${THEME.colors.border}`,
                    fontSize: 14,
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: '600', marginBottom: 4, color: THEME.colors.textMain }}>
                  Número *
                </label>
                <input
                  type="text"
                  placeholder="Ex: 120"
                  value={numero}
                  onChange={(e) => setNumero(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: THEME.borderRadius.md,
                    border: `1px solid ${THEME.colors.border}`,
                    fontSize: 14,
                    boxSizing: 'border-box',
                  }}
                />
              </div>
            </div>

            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: '600', marginBottom: 4, color: THEME.colors.textMain }}>
                Bairro *
              </label>
              <input
                type="text"
                placeholder="Ex: Centro"
                value={bairro}
                onChange={(e) => setBairro(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: THEME.borderRadius.md,
                  border: `1px solid ${THEME.colors.border}`,
                  fontSize: 14,
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: '600', marginBottom: 4, color: THEME.colors.textMain }}>
                  Cidade *
                </label>
                <input
                  type="text"
                  placeholder="Ex: Tiradentes"
                  value={cidade}
                  onChange={(e) => setCidade(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: THEME.borderRadius.md,
                    border: `1px solid ${THEME.colors.border}`,
                    fontSize: 14,
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: '600', marginBottom: 4, color: THEME.colors.textMain }}>
                  UF *
                </label>
                <input
                  type="text"
                  placeholder="MG"
                  maxLength={2}
                  value={estado}
                  onChange={(e) => setEstado(e.target.value.toUpperCase())}
                  required
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: THEME.borderRadius.md,
                    border: `1px solid ${THEME.colors.border}`,
                    fontSize: 14,
                    boxSizing: 'border-box',
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Botão de Envio Touch */}
        <button
          type="submit"
          disabled={carregando}
          style={{
            width: '100%',
            padding: '14px',
            backgroundColor: THEME.colors.primary,
            color: '#FFFFFF',
            border: 'none',
            borderRadius: THEME.borderRadius.lg,
            fontSize: 16,
            fontWeight: '700',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(30, 58, 138, 0.25)',
            marginBottom: 24,
          }}
        >
          {carregando ? 'Salvando Acomodação...' : isEdicao ? 'Salvar Alterações' : 'Cadastrar Hospedagem'}
        </button>
      </form>
    </div>
  );
};

export default HospedagemFormScreen;
