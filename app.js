import React, { useState, useEffect } from 'react';
import { View, Text, Button, FlatList, Image, StyleSheet, ScrollView } from 'react-native';

export default function App() {
  const [motos, setMotos] = useState([]);
  const [carregando, setCarregando] = useState(false);

  const buscarMotos = async () => {
    setCarregando(true);
    try {
      const resposta = await fetch('https://api.api-ninjas.com/v1/motorcycles?limit=10', {
        headers: { 'X-Api-Key': 'YflCT9at9RM1GevJbquHRg==4LEvQnSBgPc27snX' }, 
      });
      const dados = await resposta.json();
      setMotos(dados);
    } catch (erro) {
      console.error('Erro ao buscar motos:', erro);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    buscarMotos();
  }, []);

  return (
    <ScrollView style={estilos.container}>
      <Text style={estilos.titulo}>Motos de Alta Cilindrada 🏍️</Text>
      <Button title="Carregar Modelos" onPress={buscarMotos} />
      {carregando && <Text style={{marginVertical: 10}}>Carregando...</Text>}

      {motos.map((moto, index) => (
        <View key={index} style={estilos.item}>
          {moto.image_url ? (
            <Image source={{ uri: moto.image_url }} style={estilos.imagem} />
          ) : (
            <Text>Sem imagem disponível</Text>
          )}
          <Text style={estilos.nome}>{moto.name}</Text>
          <Text style={estilos.fabricante}>{moto.manufacturer}</Text>
          <Text>Cilindrada: {moto.cylinders ? moto.cylinders : 'N/A'}</Text>
          <Text>Ano: {moto.year ? moto.year : 'N/A'}</Text>
          <Text>Tipo: {moto.type ? moto.type : 'N/A'}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  item: {
    marginBottom: 20,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  imagem: {
    width: 200,
    height: 120,
    borderRadius: 10,
    marginBottom: 10,
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  fabricante: {
    fontSize: 16,
    color: '#555',
    marginBottom: 5,
  },
});
