import React from "react";
import { Text, View, TouchableOpacity } from "react-native";
import styles from "./styles"; // importando os estilos separados

export default function App() {
  return (
    <View style={styles.container}>
      {/* Logo */}
      <Text style={styles.logo}>🐬 EducaSenai</Text>

      {/* Título */}
      <Text style={styles.title}>Bem-vindo</Text>

      {/* Subtítulo */}
      <Text style={styles.subtitle}>
        Aprenda, evolua e transforme o futuro com o SENAI.
      </Text>

      {/* Botão */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Começar</Text>
      </TouchableOpacity>
    </View>
  );
}
