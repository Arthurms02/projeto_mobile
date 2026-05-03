import {Text, Pressable, StyleSheet} from 'react-native';
import { Ionicons } from '@expo/vector-icons';


export function ButtonPrimary({text, icon, onClick}) {
    return (
        <Pressable style={({pressed}) => [
            styles.button_primary, 
            {opacity : pressed ? 0.5: 1.0}
            ]} 
            onPress={onClick}>
            <Ionicons name={icon} size={20} color="white" />
            <Text style={styles.button_primary_text}>{text}</Text>
        </Pressable>
    );
}

export function ButtonSecondary({text, icon, onClick}) {
    return (
        <Pressable style={({pressed}) => [
            styles.button_secondary,
            {opacity : pressed ? 0.5: 1.0}
        ]} onPress={onClick}>
            <Ionicons name={icon} size={20} color="#f79191" />
            <Text style={styles.button_secondary_text}>{text}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button_primary:{
    width: '100%',
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    backgroundColor: 'green',
    borderRadius: 8,
    padding: 12,
    justifyContent:'center',
  }
  ,button_primary_text:{
    color: 'white',
    fontWeight: 'bold',
  }
  ,button_secondary:{
    width: '100%',
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    backgroundColor: 'red',
    borderRadius: 8,
    padding: 12,
    justifyContent:'center',
  },
  button_secondary_text:{
    color: 'white',
    fontWeight: 'bold',
  },
});