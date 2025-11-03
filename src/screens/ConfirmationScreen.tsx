
import React from 'react';
import { Button, Text, View, StyleSheet, TouchableOpacity } from 'react-native';

export default function ConfirmationScreen({ route, navigation }) {
  const { minValue } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hasil</Text>
      <View style={styles.resultContainer}>
        <Text style={styles.resultText}>Nilai terkecil adalah: {minValue}</Text>
      </View>
      <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>Kembali</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
  },
  resultContainer: {
    width: '100%',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 30,
  },
  resultText: {
    fontSize: 18,
    color: '#333',
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#007BFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
