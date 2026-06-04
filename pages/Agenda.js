import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Linking,
  Alert,
  Modal,
} from 'react-native';

// Importando os componentes que você já tem no seu projeto
import { Header } from '../components/header/index';
import { Menu } from '../components/menu/index';
import { Feather } from '@expo/vector-icons';
import useStorage from '../hooks/useStore';
import { useIsFocused } from '@react-navigation/native';


// --- DADOS MOCADOS INICIAIS ---
const visitasIniciais = [
  {
    id: '1',
    nome: 'Residência Magnólia',
    endereco: 'Alameda das Garças, 450',
    servico: 'Limpeza e Tratamento',
    hora: '09:30',
    status: 'pendente', // Pode ser 'pendente' ou 'concluido'
  },
  {
    id: '2',
    nome: 'Edifício Blue Horizon',
    endereco: 'Av. Atlântica, 1200',
    servico: 'Manutenção Mensal',
    hora: '14:00',
    status: 'concluido',
  }
];

export default function AgendaPage({ mudarTela }) {
  // --- ESTADOS ---
  const [modalVisivel, setModalVisivel] = useState(false);
  
  // Estados para o formulário de Nova Visita
  const [novoCliente, setNovoCliente] = useState('');
  const [novoEndereco, setNovoEndereco] = useState('');
  const [novoServico, setNovoServico] = useState('');
  
  // A Storage para salvar os itens
  const [visitas, setVisitas] = useState([]);
  const focused = useIsFocused();
  const { saveItem, getItem, removeItem } = useStorage();

  useEffect(()=>{
    async function carregarAgenda(){
      const agendamentos = await getItem("@agenda")
      setVisitas(agendamentos);
    }
    carregarAgenda();
  }, [focused])


  // --- REQUISITO 1: Criação de visitas manuais avulsas ---
  const adicionarVisita = async () => {
    if (!novoCliente || !novoEndereco) {
      Alert.alert("Atenção", "Preencha pelo menos o nome e endereço!");
      return;
    }

    const novaVisita = {
      id: Math.random().toString(), // Gera um ID aleatório simples
      nome: novoCliente,
      endereco: novoEndereco,
      servico: novoServico || 'Serviço Avulso',
      hora: 'A combinar',
      status: 'pendente'
    };

    await saveItem("@agenda", novaVisita);

    // Adiciona a nova visita no topo da lista
    setVisitas([novaVisita, ...visitas]);
    
    // Limpa os campos e fecha o modal
    setNovoCliente('');
    setNovoEndereco('');
    setNovoServico('');
    setModalVisivel(false);
  };

  // --- REQUISITO 2: Integração com GPS (Maps/Waze) ---
  const abrirRotaGPS = (endereco) => {
    // Formata o endereço para a URL do Google Maps
    const urlMaps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(endereco)}`;
    Linking.openURL(urlMaps).catch(() => {
      Alert.alert("Erro", "Não foi possível abrir o GPS.");
    });
  };

  // --- REQUISITO 3: Registro de conclusão de serviço ---
  const marcarComoConcluido = (id) => {
    Alert.alert("Sucesso", "Serviço marcado como concluído!");
    const visitasAtualizadas = visitas.map(visita => {
      if (visita.id === id) {
        return { ...visita, status: 'concluido' };
      }
      return visita;
    });
    setVisitas(visitasAtualizadas);
  };

  // --- REQUISITO 4: Geração de Boletim Mensal ---
  const gerarBoletimPDF = async (item) => {
    const novosAgendamentos = await removeItem("@agenda", item);
    setVisitas(novosAgendamentos);
  };

  // --- RENDERIZAÇÃO DE CADA VISITA NA LISTA ---
  const renderItem = ({ item }) => {
    const isConcluido = item.status === 'concluido';

    return (
      <View style={[styles.card, isConcluido && styles.cardConcluido]}>
        {/* Cabeçalho do Card */}
        <View style={styles.cardHeader}>
          <Text style={styles.clientName}>{item.nome}</Text>
          <View style={isConcluido ? styles.badgeSuccess : styles.badgePending}>
            <Text style={isConcluido ? styles.badgeSuccessText : styles.badgePendingText}>
              {isConcluido ? 'CONCLUÍDO' : 'PENDENTE'}
            </Text>
          </View>
        </View>

        <Text style={styles.serviceText}>{item.servico} - {item.hora}</Text>

        <View style={styles.locationRow}>
          <Feather name="map-pin" size={14} color="#666" />
          <Text style={styles.locationText}>{item.endereco}</Text>
        </View>

        {/* Botões de Ação do Card */}
        <View style={styles.actionRow}>
          
          {/* Botão GPS sempre disponível */}
          <TouchableOpacity style={styles.btnGPS} onPress={() => abrirRotaGPS(item.endereco)}>
            <Feather name="navigation" size={14} color="#005C97" />
            <Text style={styles.btnGPSText}>Rota</Text>
          </TouchableOpacity>

          {/* Renderização Condicional: Se pendente mostra "Concluir", se concluído mostra "PDF" */}
          {!isConcluido ? (
            <TouchableOpacity style={styles.btnConcluir} onPress={() => marcarComoConcluido(item.id)}>
              <Feather name="check" size={14} color="#FFF" />
              <Text style={styles.btnWhiteText}>Finalizar</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.btnPDF} onPress={() => gerarBoletimPDF(item)}>
              <Feather name="file-text" size={14} color="#FFF" />
              <Text style={styles.btnWhiteText}>Gerar Boletim</Text>
            </TouchableOpacity>
          )}

        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header />

      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>Sua Agenda de Hoje</Text>
      </View>

      <FlatList
        data={visitas}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* BOTÃO FLUTUANTE PARA NOVA VISITA */}
      <TouchableOpacity style={styles.fab} onPress={() => setModalVisivel(true)}>
        <Feather name="plus" size={28} color="#FFF" />
      </TouchableOpacity>

      {/* MODAL DE CADASTRO DE VISITA AVULSA */}
      <Modal visible={modalVisivel} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Nova Visita Avulsa</Text>
            
            <TextInput style={styles.input} placeholder="Nome do Cliente" value={novoCliente} onChangeText={setNovoCliente} />
            <TextInput style={styles.input} placeholder="Endereço Completo" value={novoEndereco} onChangeText={setNovoEndereco} />
            <TextInput style={styles.input} placeholder="Serviço (ex: Troca de Areia)" value={novoServico} onChangeText={setNovoServico} />

            <TouchableOpacity style={styles.btnSaveModal} onPress={adicionarVisita}>
              <Text style={styles.btnSaveModalText}>Agendar Visita</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnCloseModal} onPress={() => setModalVisivel(false)}>
              <Text style={styles.btnCloseModalText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Menu mudarTela={mudarTela} telaAtiva="Agenda" />
    </SafeAreaView>
  );
}

// --- ESTILOS ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8FB',
  },
  pageHeader: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#004A8F',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100, // Espaço para o Menu Inferior
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#38D6EE', // Cor de visitas pendentes
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
  },
  cardConcluido: {
    borderLeftColor: '#34D399', // Verde quando concluído
    opacity: 0.8, // Fica um pouco transparente para indicar que já passou
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  clientName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  serviceText: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  locationText: {
    fontSize: 13,
    color: '#666',
    marginLeft: 6,
  },
  badgePending: {
    backgroundColor: '#FFF3CD',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  badgePendingText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#856404',
  },
  badgeSuccess: {
    backgroundColor: '#D1FAE5',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  badgeSuccessText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#065F46',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 12,
  },
  btnGPS: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6ECF0',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  btnGPSText: {
    color: '#005C97',
    fontWeight: 'bold',
    fontSize: 13,
    marginLeft: 6,
  },
  btnConcluir: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#38D6EE',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  btnPDF: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#004A8F',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  btnWhiteText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 13,
    marginLeft: 6,
  },
  fab: {
    position: 'absolute',
    bottom: 90,
    right: 20,
    backgroundColor: '#005C97',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    zIndex: 10,
  },
  // --- Estilos do Modal ---
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#004A8F',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 14,
  },
  btnSaveModal: {
    backgroundColor: '#34D399',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  btnSaveModalText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  btnCloseModal: {
    padding: 15,
    alignItems: 'center',
  },
  btnCloseModalText: {
    color: '#EF4444',
    fontWeight: 'bold',
    fontSize: 14,
  }
});