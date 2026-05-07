import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';



export function FilterButton( { categorias, filtroAtual, setFiltroAtual } ) {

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

    return (
        <View style={styles.filtersContainer}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {categorias.map((categoria) => (
                    <TouchableOpacity
                        key={categoria}
                        style={[styles.filterButton, filtroAtual === categoria && styles.filterButtonActive]}
                        onPress={() => setFiltroAtual(categoria)} // Atualiza o filtro selecionado
                    >
                        <Text style={[styles.filterText, filtroAtual === categoria && styles.filterTextActive]}>
                            {categoria}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    filtersContainer: {
        paddingLeft: 20,
        marginBottom: 15,
    },
    filterButton: {
        backgroundColor: '#E6ECF0',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        marginRight: 10,
    },
    filterButtonActive: {
        backgroundColor: '#005C97',
    },
    filterText: {
        color: '#555',
        fontWeight: '600',
    },
    filterTextActive: {
        color: '#FFF',
    },
});