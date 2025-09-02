import { useState, useEffect } from "react";
import { View, Image, TouchableOpacity, Text, FlatList, Alert } from "react-native";
import { styles } from "./styles";

import { Input } from "../../components/Input";
import { Button } from "../../components/Button";
import { Item } from "../../components/Item";

import { Filter } from "../../components/Filter";
import { FilterStatus } from "../../types/FilterStatus";

import { itemsStorage, ItemStorage } from "../../storage/itemsStorage";

const FILTER_STATUS: FilterStatus[] = [
  FilterStatus.DONE,
  FilterStatus.PENDING,
];


export default function Home() {
  const [filter, setFilter] = useState(FilterStatus.PENDING);
  const [description, setDescription] = useState("");
  const [items, setItems] = useState<ItemStorage[]>([]);

  async function handleAddItem() {
    if (!description.trim()) {
      return Alert.alert(
        "Adicionar",
        "Insira a descrição do item que deseja adicionar."
      );
    }

    const newItem = {
      id: Math.random().toString(36).substring(2),
      item: description,
      status: FilterStatus.DONE,
    };

    await itemsStorage.add(newItem);
    setFilter(FilterStatus.PENDING);
    setDescription("");
    itemsByStatus();
  }

  async function itemsByStatus() {
    try {
      const response = await itemsStorage.getByStatus(filter);
      setItems(response);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível filtrar os itens.");
    }
  }

  async function handleRemove(id: string) {
    try {
      await itemsStorage.remove(id);
      itemsByStatus();
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível remover o item.");
    }
  }

  function handleClear() {
    Alert.alert("Limpar", "Deseja realmente limpar a lista?", [
      {
        text: "Sim",
        onPress: async () => {
          await itemsStorage.clearAll();
          itemsByStatus();
        },
      },
      {
        text: "Não",
        style: "cancel",
      },
    ]);
  }

  async function handleStatusChange(id: string) {
    try {
      await itemsStorage.togleStatus(id);
      await itemsByStatus();
    } catch (error) {
      Alert.alert("Erro", "Não foi possível atualizar o status do item.");
    }
  }

  useEffect(() => {
    itemsByStatus();
  }, [filter]);

  return (
    <View style={styles.container}>
      <Image
        style={styles.logo}
        source={require("../../assets/logo.png")}
      />

      <View style={styles.form}>
        <Input
          placeholder="O que voce precisa comprar?"
          onChangeText={setDescription}
          value={description}
        />
        <Button
          text="Adicionar"
          activeOpacity={0.1}
          onPress={handleAddItem}
        />
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          {FILTER_STATUS.map((status) => (
            <Filter
              key={status}
              status={status}
              isActive={status === filter}
              onPress={() => setFilter(status)}
            />
          ))}

          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClear}
          >
            <Text style={styles.clearText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Item
              data={item}
              onStatusChange={() => handleStatusChange(item.id)}
              onRemove={() => handleRemove(item.id)}
            />
          )}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={() => (
            <Text style={styles.empty}>Nenhum item encontrado</Text>
          )}
        />
      </View>
    </View>
  );
}
