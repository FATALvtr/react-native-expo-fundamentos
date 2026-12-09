import { FlatList, Text } from "react-native";

const produtos = [
    {id: 1, nome: 'Notebook'},
    {id: 2, nome: 'Celular'},
    {id: 3, nome: 'Mouse'}
]

export default function HomeScreen() {
  return (
    <FlatList
      data={produtos}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <Text>{item.nome}</Text> 
      )}
    />
  );
}