import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather, FontAwesome5 } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

// Recebemos a função 'mudarTela' e a 'telaAtiva' das páginas
export function Menu( {telaAtiva} ) {
    const navigation = useNavigation();

    return (
        <View style={styles.bottomNav}>

                {/* Botão AGENDA */}
                <TouchableOpacity
                  style={[styles.navItem, telaAtiva === 'Agenda' && styles.navItemActive]}
                  onPress={() => navigation.navigate('Agenda')}
                >
                  <Feather name="calendar" size={24} color={telaAtiva === 'Agenda' ? "#005C97" : "#666"} />
                  <Text style={[styles.navText, telaAtiva === 'Agenda' && styles.navTextActive]}>Agenda</Text>
                </TouchableOpacity>

                {/* Botão CLIENTES */}
                <TouchableOpacity
                  style={[styles.navItem, telaAtiva === 'Clientes' && styles.navItemActive]}
                  onPress={() => navigation.navigate('Clientes')}
                >
                  <Feather name="users" size={24} color={telaAtiva === 'Clientes' ? "#005C97" : "#666"} />
                  <Text style={[styles.navText, telaAtiva === 'Clientes' && styles.navTextActive]}>Clientes</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.navItem, telaAtiva === 'Financeiro' && styles.navItemActive]} 
                color={telaAtiva === 'Financeiro' ? "#005C97" : "#666"} onPress={() => navigation.navigate('Financeiro')}>
                  <FontAwesome5 name="money-bill-wave" size={24} color={telaAtiva === 'Financeiro' ? "#005C97" : "#666"} />
                  <Text style={[styles.navText, telaAtiva === 'Financeiro' && styles.navTextActive]}>Financeiro</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.navItem, telaAtiva === 'Estoque' && styles.navItemActive]}
                 color={telaAtiva === 'Estoque' ? "#005C97" : "#666"} 
                 onPress={() => navigation.navigate('Estoque')}>
                  <Feather name="package" size={24} color={telaAtiva === 'Estoque' ? "#005C97" : "#666"} />
                  <Text style={[styles.navText, telaAtiva === 'Estoque' && styles.navTextActive]}>Estoque</Text>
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