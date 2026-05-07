import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
  SafeAreaView,
  ScrollView
} from 'react-native';
import { Header } from '../components/header/index';
import { SearchBar } from '../components/searchBar/index';
import { FilterButton }  from '../components/filterButton/index';
import { Menu } from '../components/menu/index';

import { Feather, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

// ---  DADOS MOCADOS ---
// Criamos uma lista de clientes para preencher nossa tela
const clientesMock = [
  {
    id: '1',
    nome: 'Ricardo Mendonça',
    tipo: 'ALVENARIA',
    bairro: 'Jardim das Águas',
    statusType: 'icons', // Para renderizar os ícones de check e gota
  },
  {
    id: '2',
    nome: 'Ana Beatriz Silva',
    tipo: 'VINIL',
    bairro: 'Condomínio Solar',
    statusType: 'alert',
    statusText: 'Manutenção Pendente'
  },
  {
    id: '3',
    nome: 'Marcos Oliveira',
    tipo: 'FIBRA',
    bairro: 'Vila Mariana',
    statusType: 'schedule',
    statusText: 'Próxima visita: Amanhã'
  },
  {
    id: '4',
    nome: 'Sônia Ferreira',
    tipo: 'ALVENARIA',
    bairro: 'Parque dos Lagos',
    statusType: 'paid',
    statusText: 'PAGO'
  },
];

export default function ClientesPage({ mudarTela }) {
  // --- ESTADOS (useState) ---
  // O estado 'busca' guarda o que o usuário digita
  const [busca, setBusca] = useState('');
  // O estado 'filtroAtual' guarda o botão de categoria clicado
  const [filtroAtual, setFiltroAtual] = useState('Todos');

  const categorias = ['Todos', 'Vinil', 'Fibra', 'Alvenaria'];

  // --- LÓGICA DE FILTRAGEM ---
  // Filtramos a lista de clientes com base na busca e na categoria selecionada
  const clientesFiltrados = clientesMock.filter(cliente => {
    const correspondeBusca = cliente.nome.toLowerCase().includes(busca.toLowerCase()) ||
                             cliente.bairro.toLowerCase().includes(busca.toLowerCase());
    const correspondeFiltro = filtroAtual === 'Todos' || cliente.tipo.toLowerCase() === filtroAtual.toLowerCase();

    return correspondeBusca && correspondeFiltro;
  });

  // ---  RENDERIZAÇÃO DO STATUS DOS CARDS ---
  // Uma função para desenhar a parte de baixo de cada cartão, dependendo do status do cliente
  const renderStatus = (cliente) => {
    if (cliente.statusType === 'icons') {
      return (
        <View style={styles.statusRow}>
          <View style={styles.iconCircleGreen}><Feather name="check" size={14} color="#FFF" /></View>
          <View style={styles.iconCircleBlue}><Feather name="droplet" size={14} color="#004A8F" /></View>
        </View>
      );
    }
    if (cliente.statusType === 'alert') {
      return (
        <View style={styles.statusRow}>
          <View style={styles.redDot} />
          <Text style={styles.statusTextAlert}>{cliente.statusText}</Text>
        </View>
      );
    }
    if (cliente.statusType === 'schedule') {
      return (
        <View style={styles.statusRow}>
          <Feather name="calendar" size={14} color="#005C97" />
          <Text style={styles.statusText}>{cliente.statusText}</Text>
        </View>
      );
    }
    if (cliente.statusType === 'paid') {
      return (
        <View style={styles.badgePaid}>
          <Text style={styles.badgePaidText}>{cliente.statusText}</Text>
        </View>
      );
    }
  };

  // --- RENDERIZAÇÃO DE CADA CLIENTE (Item da Lista) ---
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.clientName}>{item.nome}</Text>
        <View style={styles.typeBadge}>
          <Text style={styles.typeBadgeText}>{item.tipo}</Text>
        </View>
      </View>

      <View style={styles.locationRow}>
        <Feather name="map-pin" size={14} color="#666" />
        <Text style={styles.locationText}>{item.bairro}</Text>
      </View>

      <View style={styles.cardFooter}>
        {renderStatus(item)}
        <TouchableOpacity style={styles.detailsButton}>
          <Text style={styles.detailsText}>Ver detalhes</Text>
          <Feather name="chevron-right" size={16} color="#005C97" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* CABEÇALHO */}
        <Header />
      {/* BARRA DE BUSCA */}
      <SearchBar setBusca={setBusca} busca={busca} />

      {/* FILTROS (Botões) */}
      <FilterButton
        categorias={categorias}
        filtroAtual={filtroAtual}
        setFiltroAtual={setFiltroAtual}
      />

      {/* LISTA DE CLIENTES */}
      <FlatList
        data={clientesFiltrados}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
      {/* BOTÃO FLUTUANTE DE ADICIONAR (+) */}
      <TouchableOpacity style={styles.fab}>
        <Feather name="user-plus" size={24} color="#005C97" />
      </TouchableOpacity>

      {/* MENU INFERIOR */}
      <Menu mudarTela={mudarTela} telaAtiva="Clientes" />

    </SafeAreaView>
  );
}

// --- ESTILOS ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8FB', // Fundo azul bem clarinho
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100, // Espaço para não ficar atrás do menu inferior
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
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
  },
  typeBadge: {
    backgroundColor: '#E6ECF0',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  typeBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#005C97',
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
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircleGreen: {
    backgroundColor: '#34D399',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 4,
  },
  iconCircleBlue: {
    backgroundColor: '#D1E8FF',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  redDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
    marginRight: 6,
  },
  statusTextAlert: {
    fontSize: 12,
    color: '#666',
  },
  statusText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 6,
  },
  badgePaid: {
    backgroundColor: '#6EE7B7',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  badgePaidText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#065F46',
  },
  detailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailsText: {
    color: '#005C97',
    fontWeight: 'bold',
    fontSize: 13,
    marginRight: 4,
  },
  fab: {
    position: 'absolute',
    bottom: 90,
    right: 20,
    backgroundColor: '#38D6EE',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
    zIndex: 10,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingVertical: 12,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 10,
  },
  navItem: {
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  navItemActive: {
    backgroundColor: '#D1E8FF',
    borderRadius: 16,
  },
  navText: {
    fontSize: 10,
    color: '#666',
    marginTop: 4,
  },
  navTextActive: {
    color: '#005C97',
    fontWeight: 'bold',
  },
});