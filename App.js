
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [savedText, setSavedText] = useState('');

  const handleSave = () => {
    const content = inputText.trim();

    if (content === '') {
      return;
    }

    setSavedText(content);
  };

  const handleClear = () => {
    setInputText('');
    setSavedText('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ghi nhớ nhanh</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập nội dung..."
        value={inputText}
        onChangeText={setInputText}
        multiline
      />

      <View style={styles.buttons}>
        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
        >
          <Text style={styles.buttonText}>Lưu</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.clearButton}
          onPress={handleClear}
        >
          <Text style={styles.buttonText}>Xóa</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.result}>
        {savedText
          ? `Nội dung đã lưu: ${savedText}`
          : 'Chưa lưu nội dung'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    justifyContent: 'center',
    backgroundColor: '#f2f4f8',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  saveButton: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 8,
    width: '40%',
    alignItems: 'center',
  },
  clearButton: {
    backgroundColor: '#e53935',
    padding: 15,
    borderRadius: 8,
    width: '40%',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  result: {
    marginTop: 25,
    fontSize: 18,
    color: '#333',
  },
});
