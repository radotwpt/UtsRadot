
import React, { useState } from 'react';
import { Button, TextInput, View, Alert, StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function FindMinValueScreen({ navigation }) {
  const [val1, setVal1] = useState('');
  const [val2, setVal2] = useState('');
  const [val3, setVal3] = useState('');
  const [val4, setVal4] = useState('');

  const handleSearch = () => {
    if (!val1 || !val2 || !val3 || !val4) {
      Alert.alert('Input Tidak Lengkap', 'Semua nilai harus dimasukkan.');
      return;
    }
    const values = [val1, val2, val3, val4].map(Number);
    const minValue = Math.min(...values);
    navigation.navigate('Confirmation', { minValue });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cari Nilai Terkecil</Text>
      <TextInput placeholder="Nilai 1" value={val1} onChangeText={setVal1} style={styles.input} keyboardType="numeric" placeholderTextColor="#888" />
      <TextInput placeholder="Nilai 2" value={val2} onChangeText={setVal2} style={styles.input} keyboardType="numeric" placeholderTextColor="#888" />
      <TextInput placeholder="Nilai 3" value={val3} onChangeText={setVal3} style={styles.input} keyboardType="numeric" placeholderTextColor="#888" />
      <TextInput placeholder="Nilai 4" value={val4} onChangeText={setVal4} style={styles.input} keyboardType="numeric" placeholderTextColor="#888" />
      <TouchableOpacity style={styles.button} onPress={handleSearch}>
        <Text style={styles.buttonText}>Cari</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.button, styles.logoutButton]} onPress={() => navigation.replace('Login')}>
        <Text style={styles.buttonText}>Logout</Text>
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
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#007BFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    marginTop: 10,
  },
  logoutButton: {
    backgroundColor: '#dc3545',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

