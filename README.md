import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";

export default function EcoMapsOITIS() {
  const [categoryId, setCategoryId] = useState(null);

  const categories = [
    { id: 1, name: "Desmatamento" },
    { id: 2, name: "Queimadas" },
    { id: 3, name: "Lixo Irregular" },
    { id: 4, name: "Poluição da Água" },
    { id: 5, name: "Poluição do Ar" },
    { id: 6, name: "Fauna e Flora" },
    { id: 7, name: "Esgoto a céu aberto" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>EcoMaps-OITIS</Text>

      <Text style={styles.description}>
        Aplicativo para registrar e localizar problemas ambientais como
        desmatamento, queimadas, lixo irregular e outros impactos ambientais.
      </Text>

      <Text style={styles.subtitle}>Categorias</Text>

      <ScrollView>
        {categories.map((item) => {
          const selected = categoryId === item.id;

          return (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.button,
                selected && styles.buttonSelected,
              ]}
              onPress={() => setCategoryId(item.id)}
            >
              <Text style={[styles.text, selected && styles.textSelected]}>
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <Text style={styles.footer}>
        Selecionado: {categoryId ? categoryId : "nenhuma categoria"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },

  description: {
    fontSize: 14,
    color: "#444",
    marginBottom: 15,
  },

  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },

  button: {
    padding: 12,
    backgroundColor: "#e3f2fd",
    marginBottom: 10,
    borderRadius: 8,
  },

  buttonSelected: {
    backgroundColor: "#2196F3",
  },

  text: {
    textAlign: "center",
    color: "#333",
  },

  textSelected: {
    color: "#fff",
    fontWeight: "bold",
  },

  footer: {
    marginTop: 10,
    fontSize: 14,
    color: "#666",
  },
});