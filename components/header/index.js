import { View, Text, Image, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export function Header() {
    return (
         <View style={styles.header}>
                 <View style={styles.logoContainer}>
                   <MaterialIcons name="waves" size={28} color="#005C97" />
                   <Text style={styles.logoText}>Liquid Precision</Text>
                 </View>
                 <Image
                   source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }}
                   style={styles.avatar}
                 />
               </View>
        );
}

const styles = StyleSheet.create({
    header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#004A8F',
    marginLeft: 8,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
});