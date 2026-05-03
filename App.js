import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Pressable, Modal } from 'react-native';
import { Rating } from 'react-native-ratings';
import { Ionicons } from '@expo/vector-icons';
import { ButtonPrimary, ButtonSecondary } from './components/button';
import React, {useState} from 'react';
import Toast from 'react-native-toast-message';
import LoginModel from './components/login-model';


export default function App() {

  const [isFavorited, setFavorited] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);

  function setFavoritedValue(value){
    setFavorited(value);
    Toast.show({
      type: 'success',
      text1: value ? 'Livro adicionado aos favoritos!' : 'Livro removido dos favoritos!',
    })
  }

  return (
    <View style={styles.container}>
      <View style={styles.gallery}>
        <Image
        source={require('./assets/livros.jpg')}
        style={styles.image}
        />
      </View>
      <View style={styles.details}>
        <View style={styles.header}>
          <Text style={styles.title} >Livros para venda</Text>
          <Text style={styles.author} >Autor: desconhecido</Text>
          <Rating
          style={styles.rating}
          imageSize={20}
          defaultRating={5}
          />
        </View>
        <View style={styles.divider}/>
        <View style={styles.price}>
          <Text style={styles.price_symbol}>R$</Text>
          <Text style={styles.price_value}>29,90</Text>
        </View>
        <View style={styles.container_buttons}>
          <ButtonSecondary text={isFavorited ? "REMOVER DOS FAVORITOS" : "ADICIONAR AOS FAVORITOS"} icon={isFavorited ? "heart" : "heart-outline"} onClick={() => setFavoritedValue(!isFavorited)} />
          <ButtonPrimary text="COMPRAR" icon="cart" onClick={() => setModalVisible(true)} />
        </View>
      </View>
      <Toast/>
      <Modal visible={isModalVisible}
        animationType="fade"
        transparent={true}
        onRequestClose={() => {}}>
        <LoginModel onClose={() => setModalVisible(false)} />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gallery:{
    height: 200,
    width: '100%',
    backgroundColor: '#302f2f',
  },
  image:{
    width: '60%',
    height: 200,
    marginLeft: '20%',
    resizeMode: 'contain',
  },
  header:{
    flex:1,
    alignItems:'start',
  },
  details:{
    padding: 12,
    width: '100%',
  },
  title:{
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'left',
  },
  author:{
    fontSize: 18,
    color: '#4b4b4b',
    textAlign: 'left'
  },
  rating:{
    alignSelf:'flex-start',
    marginVertical: 8,
  },
  divider:{
    width:'100%',
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#000000',
  },
  container_buttons:{
    flexDirection: 'column',
    gap: 12,
    marginTop: 12,
    alignContent: 'center',
    justifyContent: 'center',
  },
  price:{
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: 4,
    marginTop: 12,
  },
  price_symbol:{
    fontSize: 18,
    fontWeight: 'bold',
  },
  price_value:{
    fontSize: 24,
    fontWeight: 'bold',
  },
});
