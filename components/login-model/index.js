import { StyleSheet, Text, View } from 'react-native';
import { ButtonPrimary, ButtonSecondary } from '../button';

export default function LoginModel({onClose}) {
  return (
    <View style={styles.container}>
        <View style={styles.content}>
         <Text style={styles.title}>Realizar Login</Text>
         <ButtonPrimary text="FAZER LOGIN" icon="log-in" onClick={onClose}/>
         <ButtonSecondary text="FECHAR" icon="close" onClick={onClose} />
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(24, 24, 24, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    backgroundColor: '#f0f0f0',
    padding: 20,
    borderRadius: 10,
    width: '80%',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
});