import AsyncStorage from '@react-native-async-storage/async-storage';

const useStorage = () => {

  // Buscar items salvos
  const getItem = async (key) => {
    try {
      const agendamentos = await AsyncStorage.getItem(key);
      return JSON.parse(agendamentos) || [];
    }catch(error){
      console.log("Erro ao buscar ", error)
    }
  }

  // Salvar um item no storage
  const saveItem = async (key, value) => {
    try{
      let agendamentos = await getItem(key);

      agendamentos.push(value);
      await AsyncStorage.setItem(key, JSON.stringify(agendamentos))
    }catch(error){
      console.log("Erro ao salvar item", error)
    }
  }

  // Remover um item da store
  const removeItem = async (key, item) => {

    try{
      let agendamentos = await getItem(key);

      let meusAgendamentos = agendamentos.filter((agendamento) => {
        return (agendamento.id !== item.id)
      })
      await AsyncStorage.setItem(key, JSON.stringify(meusAgendamentos))
      return meusAgendamentos;
    }catch(error){
      console.log("ERRO AO DELETAR", error)
    }
  }

  return {
    getItem,
    saveItem,
    removeItem
  }
}

export default useStorage;