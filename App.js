import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  const [nome, setNome] = useState('');
  const [compras, setCompras] = useState([
    { id: '1', nome: 'Arroz' },
    { id: '2', nome: 'Feijão' },
    { id: '3', nome: 'Café' },
  ]);

  const [editandoId, setEditandoId] = useState(null);
  const [erro, setErro] = useState('');

  function adicionar() {
    if (nome.trim() === '') {
      setErro('Digite o nome do item.');
      return;
    }

    const existe = compras.some(
      (item) => item.id !== editandoId && 
      item.nome.toLowerCase() === nome.trim().toLocaleLowerCase()
    );

    if (editandoId !== null) {
      const novaLista = compras.map((item) => {
        if (item.id === editandoId) {
          return { ...item, nome: nome.trim() };
        }
        return item;
      });

      setCompras(novaLista);
      console.log('Item atualizado:', novaLista);
    } else {
      const novoTarefa = {
        id: String(Date.now()),
        nome: nome.trim(),
      };

      const novaLista = [...compras, novoTarefa];
      setCompras(novaLista);
      console.log('Item adicionado:', novaLista);
    }

    setNome('');
    setEditandoId(null);
    setErro('');
  }

  function iniciarEdicao(id) {
    const compra = compras.find((item) => item.id === id);

    if (compra) {
      setEditandoId(compra.id);
      setNome(compra.nome);
      setErro('');
    }
  }

  function cancelarEdicao() {
    setEditandoId(null);
    setNome('');
    setErro('');
  }

  function excluir(id) {
    const novaLista = compras.filter((item) => item.id !== id);
    setCompras(novaLista);
    console.log('Item excluído:', novaLista);

    if (editandoId === id) {
      cancelarEdicao();
    }
  }
  return (
    <View style={styles.container}>
      <StatusBar style="ligth" />
      <Text style={styles.titulo}>Lista de Compras</Text>
      <Text style={styles.subtitulo}>Minhas compras</Text>

      <TextInput 
      style={styles.campo}
      placeholder='Digite um item'
      placeholderTextColor="#94a3b8"
      value={nome}
      onChangeText={(texto) => {
        setNome(texto);
        setErro('');
      }} 
      />

      <Pressable style={styles.botao} onPress={adicionar}>
        <Text style={styles.textoBotao}>
          {editandoId === null ? 'Adicionar' : 'Salvar alteração'}
        </Text>
      </Pressable>

      {editandoId !== null && (
        <Pressable style={styles.cancelar} onPress={cancelarEdicao}>
          <Text style={styles.textoBotao}>Cancelar edição</Text>
        </Pressable>
      )}

      {erro !== '' && <Text style={styles.erro}>{erro}</Text>}

      <FlatList
        data={compras}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps='handled'
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhum item cadastrada.</Text>
        }
        renderItem={({item}) => (
          <View style={styles.item}>
            <Text style={styles.nomeTarefa}>{item.nome}</Text>
            <Pressable
              style={styles.editar}
              onPress={() => iniciarEdicao(item.id)}
            >
              <Text style={styles.textoAcao}>Editar</Text>
            </Pressable>
            <Pressable 
            style={styles.excluir} 
            onPress={() => excluir(item.id)}
            >
              <Text style={styles.textoAcao}>Excluir</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 24,
  },

  titulo: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },

  subtitulo: {
    color: '#94a3b8',
    fontSize: 16,
    marginBottom: 20,
  },

  campo: {
    backgroundColor: '#1e293b',
    color: '#fff',
    fontSize: 16,
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
  },

  botao: {
    backgroundColor: '#0f766e', 
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
  },

  textoBotao: {
    color: '#fff', 
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },

  cancelar: {
    backgroundColor: '#475569', 
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },

  erro: {
    color: '#fca5a5',
    marginBottom: 12,
    fontSize: 14,
  },

  nomeTarefa: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
  },

  editar: {
    backgroundColor: '#854d0e',
    padding: 10, 
    borderRadius: 8,
  },

  excluir: {
    backgroundColor: '#991b1b',
    padding: 10,
    borderRadius: 8,
  },

  textoAcao: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  },

  vazio: {
    color: '#94a3b8',
    textAlign: 'center',
    marginTop: 24,
  },
});