import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather, FontAwesome5 } from '@expo/vector-icons';

export function Menu() {
    return (
        <View style={styles.bottomNav}>
                <TouchableOpacity style={styles.navItem}>
                  <Feather name="calendar" size={24} color="#666" />
                  <Text style={styles.navText}>Agenda</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.navItem, styles.navItemActive]}>
                  <Feather name="users" size={24} color="#005C97" />
                  <Text style={[styles.navText, styles.navTextActive]}>Clientes</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                  <FontAwesome5 name="money-bill-wave" size={20} color="#666" />
                  <Text style={styles.navText}>Financeiro</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                  <Feather name="settings" size={24} color="#666" />
                  <Text style={styles.navText}>Ajustes</Text>
                </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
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
