import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { THEME } from '../constants/theme';
import gestaoHospedagemService from '../services/gestaoHospedagemService';
import PhotoUploader from '../components/PhotoUploader';

const CampoTexto = ({ rotulo, ...props }) => (
  <View style={styles.campo}>
    <Text style={styles.rotulo}>{rotulo}</Text>
    <TextInput
      style={styles.input}
      placeholderTextColor={THEME.colors.textSubtle}
      {...props}
    />
  </View>
);

export const HospedagemFormScreen = ({ hospedagemParaEditar, onVoltar, onSalvo }) => {
  const isEdicao = Boolean(hospedagemParaEditar);

  const [titulo, setTitulo] = useState(hospedagemParaEditar?.titulo || '');
  const [descricao, setDescricao] = useState(hospedagemParaEditar?.descricao || '');
  const [precoPorNoite, setPrecoPorNoite] = useState(hospedagemParaEditar?.precoPorNoite?.toString() || '');
  const [capacidadeHospedes, setCapacidadeHospedes] = useState(hospedagemParaEditar?.capacidadeHospedes?.toString() || '2');
  const [status, setStatus] = useState(hospedagemParaEditar?.status || 'PUBLICADO');

  const [cep, setCep] = useState(hospedagemParaEditar?.cep || '');
  const [logradouro, setLogradouro] = useState(hospedagemParaEditar?.logradouro || '');
  const [numero, setNumero] = useState(hospedagemParaEditar?.numero || '');
  const [complemento, setComplemento] = useState(hospedagemParaEditar?.complemento || '');
  const [bairro, setBairro] = useState(hospedagemParaEditar?.bairro || '');
  const [cidade, setCidade] = useState(hospedagemParaEditar?.cidade || '');
  const [estado, setEstado] = useState(hospedagemParaEditar?.estado || 'MG');

  const [fotos, setFotos] = useState(
    hospedagemParaEditar?.fotos?.map((f) => f.url) || [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
    ]
  );

  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);

  const handleSubmit = async () => {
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
    <View style={styles.tela} testID="screen-formulario-hospedagem">
      <View style={styles.header}>
        <TouchableOpacity onPress={onVoltar} accessibilityLabel="Voltar" style={styles.botaoVoltar}>
          <Text style={styles.botaoVoltarTexto}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitulo}>
          {isEdicao ? 'Editar Hospedagem' : 'Cadastrar Hospedagem'}
        </Text>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView style={styles.formulario} contentContainerStyle={{ paddingBottom: 48 }}>
          {erro && (
            <View style={styles.erroBox}>
              <Text style={styles.erroTexto}>{erro}</Text>
            </View>
          )}

          <PhotoUploader fotos={fotos} onFotosChange={setFotos} />

          <View style={styles.secao}>
            <Text style={styles.secaoTitulo}>Informações Gerais</Text>

            <CampoTexto
              rotulo="Título do Anúncio *"
              placeholder="Ex: Chalé na Serra com Vista Panorâmica"
              value={titulo}
              onChangeText={setTitulo}
              maxLength={100}
            />

            <View style={styles.campo}>
              <Text style={styles.rotulo}>Descrição</Text>
              <TextInput
                placeholder="Descreva as comodidades, diferenciais e ambiente..."
                placeholderTextColor={THEME.colors.textSubtle}
                value={descricao}
                onChangeText={setDescricao}
                multiline
                numberOfLines={3}
                maxLength={500}
                style={[styles.input, styles.inputMultilinha]}
              />
            </View>

            <View style={styles.linhaDupla}>
              <View style={{ flex: 1 }}>
                <CampoTexto
                  rotulo="Diária (R$) *"
                  placeholder="Ex: 350.00"
                  value={precoPorNoite}
                  onChangeText={setPrecoPorNoite}
                  keyboardType="decimal-pad"
                />
              </View>
              <View style={{ flex: 1 }}>
                <CampoTexto
                  rotulo="Capacidade (Hóspedes) *"
                  value={capacidadeHospedes}
                  onChangeText={setCapacidadeHospedes}
                  keyboardType="number-pad"
                />
              </View>
            </View>

            {isEdicao && (
              <View style={styles.campo}>
                <Text style={styles.rotulo}>Status do Anúncio</Text>
                <View style={styles.statusLinha}>
                  {[
                    { id: 'PUBLICADO', label: 'PUBLICADO (Visível nas buscas)' },
                    { id: 'PAUSADO', label: 'PAUSADO (Oculto temporariamente)' },
                  ].map((opcao) => {
                    const selecionado = status === opcao.id;
                    return (
                      <TouchableOpacity
                        key={opcao.id}
                        onPress={() => setStatus(opcao.id)}
                        style={[
                          styles.statusOpcao,
                          {
                            borderColor: selecionado ? THEME.colors.primary : THEME.colors.border,
                            backgroundColor: selecionado
                              ? THEME.colors.primaryLight
                              : THEME.colors.surface,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.statusOpcaoTexto,
                            { color: selecionado ? THEME.colors.primary : THEME.colors.textMuted },
                          ]}
                        >
                          {opcao.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            )}
          </View>

          {!isEdicao && (
            <View style={styles.secao}>
              <Text style={styles.secaoTitulo}>Localização</Text>

              <CampoTexto
                rotulo="CEP (8 dígitos) *"
                placeholder="Ex: 35400000"
                value={cep}
                onChangeText={setCep}
                maxLength={8}
                keyboardType="number-pad"
              />

              <View style={styles.linhaDupla}>
                <View style={{ flex: 2 }}>
                  <CampoTexto
                    rotulo="Logradouro *"
                    placeholder="Rua, Avenida, Estrada..."
                    value={logradouro}
                    onChangeText={setLogradouro}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <CampoTexto
                    rotulo="Número *"
                    placeholder="Ex: 120"
                    value={numero}
                    onChangeText={setNumero}
                  />
                </View>
              </View>

              <CampoTexto
                rotulo="Complemento"
                placeholder="Apto, bloco, chalé... (opcional)"
                value={complemento}
                onChangeText={setComplemento}
              />

              <CampoTexto
                rotulo="Bairro *"
                placeholder="Ex: Centro"
                value={bairro}
                onChangeText={setBairro}
              />

              <View style={styles.linhaDupla}>
                <View style={{ flex: 2 }}>
                  <CampoTexto
                    rotulo="Cidade *"
                    placeholder="Ex: Tiradentes"
                    value={cidade}
                    onChangeText={setCidade}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <CampoTexto
                    rotulo="UF *"
                    placeholder="MG"
                    maxLength={2}
                    value={estado}
                    onChangeText={(texto) => setEstado(texto.toUpperCase())}
                    autoCapitalize="characters"
                  />
                </View>
              </View>
            </View>
          )}

          <TouchableOpacity
            onPress={handleSubmit}
            disabled={carregando}
            style={[styles.botaoSalvar, carregando && { opacity: 0.7 }]}
            testID="botao-salvar-hospedagem"
          >
            <Text style={styles.botaoSalvarTexto}>
              {carregando ? 'Salvando Acomodação...' : isEdicao ? 'Salvar Alterações' : 'Cadastrar Hospedagem'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  header: {
    backgroundColor: THEME.colors.surface,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  botaoVoltar: {
    padding: 4,
  },
  botaoVoltarTexto: {
    fontSize: 22,
    color: THEME.colors.textMain,
  },
  headerTitulo: {
    fontSize: 18,
    fontWeight: '700',
    color: THEME.colors.textMain,
  },
  formulario: {
    flex: 1,
    padding: 16,
  },
  erroBox: {
    backgroundColor: THEME.colors.dangerBg,
    padding: 12,
    borderRadius: THEME.borderRadius.md,
    marginBottom: 16,
  },
  erroTexto: {
    color: THEME.colors.danger,
    fontSize: 13,
    fontWeight: '500',
  },
  secao: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.borderRadius.xl,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  secaoTitulo: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12,
    color: THEME.colors.textMain,
  },
  campo: {
    marginBottom: 12,
  },
  rotulo: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
    color: THEME.colors.textMain,
  },
  input: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: THEME.borderRadius.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
    fontSize: 14,
    color: THEME.colors.textMain,
  },
  inputMultilinha: {
    minHeight: 72,
    textAlignVertical: 'top',
  },
  linhaDupla: {
    flexDirection: 'row',
    gap: 12,
  },
  statusLinha: {
    gap: 8,
  },
  statusOpcao: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: THEME.borderRadius.md,
    borderWidth: 1,
  },
  statusOpcaoTexto: {
    fontSize: 13,
    fontWeight: '600',
  },
  botaoSalvar: {
    paddingVertical: 14,
    backgroundColor: THEME.colors.primary,
    borderRadius: THEME.borderRadius.lg,
    alignItems: 'center',
    marginBottom: 24,
    elevation: 4,
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
  },
  botaoSalvarTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default HospedagemFormScreen;
