import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Button, Modal, StyleSheet, Text, TextInput, View } from "react-native";

const LoginScreen = () => {
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    if (password === "9876") {
      setErrorMessage("");
      router.push("./notes");
    } else {
      setErrorMessage("La clave no es valida");
    }
  };

  const closeErrorModal = () => {
    setErrorMessage("");
    setPassword("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Clave</Text>

      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
      />

      <Button
        title="Ingresar"
        color="#ce1bbf"
        onPress={handleLogin}
      />

      <Modal
        animationType="fade"
        transparent={true}
        visible={errorMessage !== ""}
        onRequestClose={closeErrorModal}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.errorTitle}>Error</Text>
            <Text style={styles.errorModalText}>{errorMessage}</Text>
            <Button 
              title="Aceptar" 
              color="#1092e9"
              onPress={closeErrorModal}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    minWidth: 300,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "left",
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#000000",
    textAlign: "center",
  },
  errorModalText: {
    fontSize: 16,
    color: "black",
    marginBottom: 20,
    textAlign: "center",
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 20,
    borderRadius: 5,
    width: "100%",
  },
  errorText: {
    color: "black",
    marginBottom: 15,
    textAlign: "center",
    fontWeight: "bold",
  },
});

export default LoginScreen;
