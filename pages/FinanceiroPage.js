import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Header } from '../components/header/index';
import { Menu } from '../components/menu/index';
import { useState } from 'react';

export default function FinanceiroPage() {


  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Card Recebimentos */}
        <View style={styles.revenueCard}>
          <Text style={styles.label}>Recebimentos do Mês</Text>
          <Text style={styles.totalValue}>R$ 12.450,00</Text>
          <View style={styles.badge}><Text style={styles.badgeText}>↗ +12% vs mês anterior</Text></View>
        </View>

        {/* Botão Ação Rápida */}
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="link" size={24} color="#fff" />
          <View style={{marginLeft: 10}}>
            <Text style={styles.actionTitle}>Gerar Link de Cobrança</Text>
            <Text style={styles.actionSubtitle}>Envie via WhatsApp em segundos</Text>
          </View>
        </TouchableOpacity>

        {/* Faturamento Mensal (Espaço para gráfico) */}
        <View style={styles.graphCard}>
          <Text style={styles.sectionTitle}>Faturamento Mensal</Text>
          <Text style={styles.graphSubtitle}>Visão semestral de lucros</Text>
          <View style={styles.graphPlaceholder} />
        </View>

        {/* Pagamentos Pendentes */}
        <View style={styles.pendingHeader}>
          <Text style={styles.sectionTitle}>Pagamentos Pendentes</Text>
          <Text style={styles.seeAll}>Ver todos {'>'}</Text>
        </View>

        {[
          { name: 'Ricardo Mendonça', value: 'R$ 350,00', date: 'Vencimento: 12/06', status: 'ATRASADO', color: '#ff7675' },
          { name: 'Ana Paula Silva', value: 'R$ 480,00', date: 'Vencimento: Hoje', status: 'PENDENTE', color: '#74b9ff' },
          { name: 'Condomínio Blue Water', value: 'R$ 2.200,00', date: 'Vencimento: 25/06', status: 'AGENDADO', color: '#b2bec3' }
        ].map((item, index) => (
          <View key={index} style={styles.paymentItem}>
            <View style={[styles.iconBox, {backgroundColor: '#e1f5fe'}]}><Ionicons name="person" size={20} color="#0077b6" /></View>
            <View style={{flex: 1, marginLeft: 15}}>
              <Text style={styles.clientName}>{item.name}</Text>
              <Text style={styles.dateText}>{item.date}</Text>
            </View>
            <View style={{alignItems: 'flex-end'}}>
              <Text style={styles.amount}>{item.value}</Text>
              <View style={[styles.statusBadge, {backgroundColor: item.color}]}><Text style={styles.statusText}>{item.status}</Text></View>
            </View>
          </View>
        ))}
      </ScrollView>

      <Menu telaAtiva="Financeiro" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  scrollContent: { padding: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  brand: { fontSize: 20, fontWeight: 'bold', color: '#003566' },
  avatarPlaceholder: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#ccc' },
  revenueCard: { backgroundColor: '#fff', padding: 20, borderRadius: 20, marginBottom: 15 },
  label: { color: '#666', fontSize: 14 },
  totalValue: { fontSize: 32, fontWeight: 'bold', marginVertical: 5 },
  badge: { backgroundColor: '#d1fae5', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, alignSelf: 'flex-start' },
  badgeText: { color: '#065f46', fontSize: 12, fontWeight: 'bold' },
  actionButton: { backgroundColor: '#0077b6', padding: 20, borderRadius: 20, flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  actionTitle: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  actionSubtitle: { color: '#e0e0e0', fontSize: 12 },
  graphCard: { backgroundColor: '#fff', padding: 20, borderRadius: 20, marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#003566' },
  graphSubtitle: { color: '#666', marginBottom: 15 },
  graphPlaceholder: { height: 150, backgroundColor: '#f1f5f9', borderRadius: 10 },
  pendingHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  seeAll: { color: '#0077b6', fontWeight: 'bold' },
  paymentItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 15, borderRadius: 15, marginBottom: 10 },
  iconBox: { padding: 10, borderRadius: 10 },
  clientName: { fontWeight: 'bold' },
  dateText: { fontSize: 12, color: '#666' },
  amount: { fontWeight: 'bold', fontSize: 16 },
  statusBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 5, marginTop: 4 },
  statusText: { fontSize: 9, color: '#fff', fontWeight: 'bold' },
  fab: { position: 'absolute', bottom: 30, right: 30, backgroundColor: '#22c5e6', padding: 15, borderRadius: 50, elevation: 5 }
});