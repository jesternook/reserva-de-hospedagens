import * as ImagePicker from 'expo-image-picker';

export const cameraService = {
  async tirarFoto() {
    try {
      const permissao = await ImagePicker.requestCameraPermissionsAsync();
      if (!permissao.granted) {
        return { sucesso: false, motivo: 'Permissão de câmera negada pelo usuário' };
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets?.[0]?.uri) {
        return { uri: result.assets[0].uri, sucesso: true, origem: 'camera' };
      }
      return { sucesso: false, motivo: 'Cancelado pelo usuário' };
    } catch (error) {
      console.warn('Erro ao acessar a câmera:', error);
      return { sucesso: false, erro: error.message };
    }
  },

  async selecionarDaGaleria() {
    try {
      const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissao.granted) {
        return { sucesso: false, motivo: 'Permissão de galeria negada pelo usuário' };
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsMultipleSelection: true,
        quality: 0.8,
      });

      if (!result.canceled && result.assets?.length) {
        return {
          fotos: result.assets.map((a) => a.uri),
          sucesso: true,
          origem: 'galeria',
        };
      }
      return { sucesso: false, motivo: 'Cancelado pelo usuário' };
    } catch (error) {
      console.warn('Erro ao acessar a galeria:', error);
      return { sucesso: false, erro: error.message };
    }
  },
};

export default cameraService;
