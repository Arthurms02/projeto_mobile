import React from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '../components/header/index';
import { Menu } from '../components/menu/index';

const DATA = [{ id: '1', name: 'Cloro', price: 'R$ 10,00 / Kg', stock: '1,10 KG EM ESTOQUE' }];

export default function EstoquePage() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <Header />
      {/* Cards de Resumo */}
      <View style={styles.summaryContainer}>
        <View style={styles.summaryCard}>
          <Text style={styles.sumLabel}>EM DINHEIRO</Text>
          <Text style={styles.sumValue}>R$ 11,00</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.sumLabel}>PRODUTOS</Text>
          <Text style={styles.sumValue}>1</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.sumLabel}>ACÚMULO GERAL</Text>
          <Text style={styles.sumValue}>1.1 KG/L</Text>
        </View>
      </View>

      {/* Busca */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color="#888" />
        <TextInput placeholder="Buscar produto..." style={styles.searchInput} />
      </View>

      {/* Lista de Produtos */}
      <FlatList
        contentContainerStyle={styles.listContainer}
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.productCard}>
            <View style={styles.productInfo}>
              <View style={styles.iconBox}><Text>💧</Text></View>
              <View>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productPrice}>{item.price}</Text>
              </View>
              <View style={styles.stockBadge}><Text style={styles.stockText}>{item.stock}</Text></View>
            </View>
            <TouchableOpacity style={styles.sellButton}>
              <Ionicons name="cart" size={18} color="#fff" />
              <Text style={styles.sellButtonText}> Vender a Cliente</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <Menu telaAtiva="Estoque" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#fcfcfc', padding: 20},
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  brand: { fontSize: 20, fontWeight: 'bold', color: '#003566' },
  summaryContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, padding: 10},
  summaryCard: { backgroundColor: '#fff', padding: 15, borderRadius: 12, width: '30%', elevation: 2 },
  sumLabel: { fontSize: 10, color: '#666', fontWeight: 'bold' },
  sumValue: { fontSize: 16, fontWeight: 'bold', marginTop: 5 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 15, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: '#eee', marginHorizontal: 10 },
  searchInput: { marginLeft: 10, flex: 1 },
  productCard: { backgroundColor: '#fff', padding: 15, borderRadius: 15, elevation: 3 },
  productInfo: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  iconBox: { backgroundColor: '#d1e7f0', padding: 15, borderRadius: 10, marginRight: 15 },
  productName: { fontSize: 18, fontWeight: 'bold' },
  productPrice: { color: '#666' },
  stockBadge: { backgroundColor: '#e8fdf0', padding: 5, borderRadius: 5, marginLeft: 'auto' },
  stockText: { fontSize: 10, color: '#00a86b', fontWeight: 'bold' },
  sellButton: { flexDirection: 'row', backgroundColor: '#0077b6', padding: 15, borderRadius: 10, justifyContent: 'center' },
  sellButtonText: { color: '#fff', fontWeight: 'bold' },
  listContainer: { paddingBottom: 20, paddingHorizontal: 10 }
});