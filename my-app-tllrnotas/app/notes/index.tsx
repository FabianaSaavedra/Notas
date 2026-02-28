import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Button,
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

interface Nota {
  id: string;
  valor: string;
}

const NotesScreen = () => {
  const [nota, setNota] = useState("");
  const [notas, setNotas] = useState<Nota[]>([]);
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();

  const validateNota = (value: string): boolean => {
    if (!value || value.trim() === "") {
      return false;
    }

    const regex = /^\d+(\.\d{1,2})?$/;

    if (!regex.test(value)) {
      return false;
    }

    const numValue = parseFloat(value);

    if (isNaN(numValue) || numValue < 0 || numValue > 5) {
      return false;
    }

    return true;
  };

  const handleAddNota = () => {
    if (nota === "") {
      setErrorMessage("Por favor ingresa una nota");
      return;
    }

    if (!validateNota(nota)) {
      setErrorMessage(
        "La nota debe ser numérica con 2 decimales (ej: 4.50) y estar entre 0.00 y 5.00",
      );
      return;
    }

    const nuevaNota: Nota = {
      id: Date.now().toString(),
      valor: nota,
    };
    setNotas([...notas, nuevaNota]);
    setErrorMessage("");
    setNota("");
  };

  const closeErrorModal = () => {
    setErrorMessage("");
  };

  const calcularPromedio = (): string => {
    if (notas.length === 0) {
      return "0.00";
    }

    const suma = notas.reduce((acc, nota) => acc + parseFloat(nota.valor), 0);
    const promedio = suma / notas.length;
    return promedio.toFixed(2);
  };

  const handleBorrar = () => {
    setNotas([]);
  };

  const handleSalir = () => {
    router.push("/");
  };

  const renderNota = ({ item, index }: { item: Nota; index: number }) => (
    <View style={styles.notaItem}>
      <Text style={styles.notaText}>
        <Text style={styles.notaNumber}>Nota {index + 1}: </Text>
        {parseFloat(item.valor).toFixed(2)}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nota:</Text>

      <TextInput
        style={styles.input}
        value={nota}
        onChangeText={setNota}
        keyboardType="decimal-pad"
      />

      <Button title="Agregar" color="#ce1bbf" onPress={handleAddNota} />

      <View style={styles.promedioContainer}>
        <Text style={styles.promedioText}>
          <Text style={styles.promedioLabel}>Promedio: </Text>
          <Text style={styles.promedioValor}>{calcularPromedio()}</Text>
        </Text>
      </View>

      <FlatList
        data={notas}
        renderItem={renderNota}
        keyExtractor={(item) => item.id}
        style={styles.flatList}
        scrollEnabled={true}
      />

      <View style={styles.buttonsContainer}>
        <View style={styles.buttonWrapper}>
          <Button title="Borrar" onPress={handleBorrar} color="#ce1bbf" />
        </View>
        <View style={styles.buttonWrapper}>
          <Button title="Salir" onPress={handleSalir} color="#1092e9" />
        </View>
      </View>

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
            <Button title="Aceptar" color="#1092e9" onPress={closeErrorModal} />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    shadowRadius: 40,
    elevation: 5,
    minWidth: 300,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 20,
    textAlign: "left",
  },
  listTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 30,
    marginBottom: 15,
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
    color: "#000000",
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
  },
  flatList: {
    flex: 1,
    marginTop: 10,
  },
  notaItem: {
    backgroundColor: "#f5e8f4",
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#ce3fc2",
  },
  notaText: {
    fontSize: 18,
    fontWeight: "500",
    color: "#000000",
  },
  notaNumber: {
    fontWeight: "bold",
    color: "#000000",
  },
  promedioContainer: {
    marginVertical: 15,
    paddingVertical: 10,
  },
  promedioText: {
    fontSize: 18,
    textAlign: "left",
  },
  promedioLabel: {
    fontWeight: "bold",
    color: "#333",
  },
  promedioValor: {
    fontWeight: "bold",
    color: "#ce1bbf",
    fontSize: 20,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    marginTop: 30,
    gap: 10,
  },
  buttonWrapper: {
    flex: 1,
  },
});

export default NotesScreen;
