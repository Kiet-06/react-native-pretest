import { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('Chưa lưu nội dung');

  const luu = () => {
    const text = input.trim();
    if (text === '') {
      return; 
    }
    setResult('Nội dung đã lưu: ' + text);
  };

  const xoa = () => {
    setInput('');
    setResult('Chưa lưu nội dung');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, textAlign: 'center' }}>Ghi nhớ nhanh</Text>

      <TextInput
        style={{ borderWidth: 1, padding: 8, marginVertical: 12 }}
        placeholder="Nhập nội dung"
        value={input}
        onChangeText={setInput}
      />

      <Button title="Lưu" onPress={luu} />
      <Button title="Xóa" onPress={xoa} />

      <Text style={{ marginTop: 16 }}>{result}</Text>
    </View>
  );
}
