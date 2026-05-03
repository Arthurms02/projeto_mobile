export default function Header() {
    return (
         <View style={styles.header}>
                  <Text style={styles.title} >Livros para venda</Text>
                  <Text style={styles.author} >Autor: desconhecido</Text>
                  <Rating
                  style={styles.rating}
                  imageSize={20}
                  defaultRating={5}
                  />
                </View>
    );
};