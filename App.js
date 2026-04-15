import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, Alert, StyleSheet, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const cardapioLanches = {
  'hamburguer': { 
    nome: 'Hambúrguer Artesanal', 
    preco: 25.50, 
    imagem: require('./assets/hamburguer.png') 
  },
  'pizza': { 
    nome: 'Pizza Individual', 
    preco: 38.00, 
    imagem: require('./assets/pizza.png') 
  },
  'hot_dog': { 
    nome: 'Hot Dog Completo', 
    preco: 20.00, 
    imagem: require('./assets/hot_dog.png') 
  }
};

const cardapioBebidas = {
  'refri_lata': { 
    nome: 'Refrigerante Lata', 
    preco: 8.00, 
    imagem: require('./assets/refri_lata.png') 
  },
  'suco': { 
    nome: 'Suco', 
    preco: 10.00, 
    imagem: require('./assets/suco.png') 
  },
  'agua': { 
    nome: 'Água', 
    preco: 5.00, 
    imagem: require('./assets/agua.png') 
  }
};

const ItemSelecionadoPreview = ({ dadosItem, rotulo }) => (
  <View style={estilos.cartaoPreview}>
    <Image source={dadosItem.imagem} style={estilos.imagem} />
    <View>
      <Text style={estilos.rotuloPreview}>{rotulo}</Text>
      <Text style={estilos.nomePreview}>{dadosItem.nome}</Text>
      <Text>R$ {dadosItem.preco.toFixed(2)}</Text>
    </View>
  </View>
);

export default function App() {
  const [chaveLanche, setChaveLanche] = useState(Object.keys(cardapioLanches)[0]);
  const [chaveBebida, setChaveBebida] = useState(Object.keys(cardapioBebidas)[0]);

  const lancheEscolhido = cardapioLanches[chaveLanche];
  const bebidaEscolhida = cardapioBebidas[chaveBebida];
  const precoTotal = lancheEscolhido.preco + bebidaEscolhida.preco;

  const confirmarPedido = () => {
    Alert.alert(
      "Pedido Confirmado!", 
      `Seu pedido:\n${lancheEscolhido.nome}\n${bebidaEscolhida.nome}\n\nTotal: R$ ${precoTotal.toFixed(2)}`
    );
  };

  return (
    <ScrollView contentContainerStyle={estilos.telaFundo}>
      <View style={estilos.cardCentral}>
        <Text style={estilos.tituloPrincipal}>FastFood App</Text>

        <View style={estilos.sessao}>
          <Text style={estilos.tituloSessao}>Selecione seu Lanche</Text>
          <View style={estilos.pickerContainer}>
            <Picker selectedValue={chaveLanche} onValueChange={setChaveLanche}>
              {Object.keys(cardapioLanches).map((chave) => (
                <Picker.Item key={chave} label={`${cardapioLanches[chave].nome} - R$ ${cardapioLanches[chave].preco.toFixed(2)}`} value={chave} />
              ))}
            </Picker>
          </View>
        </View>

        <View style={estilos.sessao}>
          <Text style={estilos.tituloSessao}>Selecione sua Bebida</Text>
          <View style={estilos.pickerContainer}>
            <Picker selectedValue={chaveBebida} onValueChange={setChaveBebida}>
              {Object.keys(cardapioBebidas).map((chave) => (
                <Picker.Item key={chave} label={`${cardapioBebidas[chave].nome} - R$ ${cardapioBebidas[chave].preco.toFixed(2)}`} value={chave} />
              ))}
            </Picker>
          </View>
        </View>

        <View style={estilos.resumoContainer}>
          <Text style={estilos.tituloSessao}>Resumo do Pedido</Text>
          <Text style={estilos.textoSimples}>Pedido: {lancheEscolhido.nome} + {bebidaEscolhida.nome}</Text>

          <ItemSelecionadoPreview dadosItem={lancheEscolhido} rotulo="Principal" />
          <ItemSelecionadoPreview dadosItem={bebidaEscolhida} rotulo="Bebida" />
          
          <Text style={estilos.textoTotal}>Total: R$ {precoTotal.toFixed(2)}</Text>
        </View>

        <TouchableOpacity style={estilos.botao} onPress={confirmarPedido}>
          <Text style={estilos.textoBotao}>Confirmar Pedido</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  telaFundo: {
    flexGrow: 1,
    backgroundColor: '#E0E0E0',
    padding: 20,
    justifyContent: 'center',
  },
  cardCentral: {
    backgroundColor: '#FFF',
    width: '100%',
    maxWidth: 450,
    alignSelf: 'center',
    padding: 25,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  tituloPrincipal: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 25, color: '#333' },
  sessao: { marginBottom: 20 },
  tituloSessao: { fontSize: 16, fontWeight: 'bold', marginBottom: 8, color: '#444' },
  pickerContainer: { borderWidth: 1, borderColor: '#D1D1D1', borderRadius: 8, backgroundColor: '#F9F9F9' },
  resumoContainer: { padding: 15, backgroundColor: '#F5F7FA', borderRadius: 10, marginBottom: 20, borderWidth: 1, borderColor: '#E5E8EB' },
  textoSimples: { marginBottom: 15, color: '#666', fontStyle: 'italic' },
  cartaoPreview: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, backgroundColor: '#FFF', padding: 10, borderRadius: 8 },
  imagem: { width: 50, height: 50, borderRadius: 25, marginRight: 15, backgroundColor: '#eee' },
  rotuloPreview: { fontSize: 12, color: '#888', textTransform: 'uppercase' },
  nomePreview: { fontSize: 15, fontWeight: 'bold', color: '#333' },
  textoTotal: { fontSize: 20, fontWeight: 'bold', textAlign: 'right', marginTop: 10, color: '#007BFF' },
  botao: { backgroundColor: '#007BFF', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  textoBotao: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});