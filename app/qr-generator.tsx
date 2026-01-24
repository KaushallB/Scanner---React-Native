import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert, Image, TouchableOpacity } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';

const QRGeneratorScreen = () => {
  const [qrType, setQrType] = useState('text');
  const [data, setData] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [ssid, setSsid] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vcardEmail, setVcardEmail] = useState('');
  const [fillColor, setFillColor] = useState('black');
  const [backColor, setBackColor] = useState('white');
  const [boxSize, setBoxSize] = useState('10');
  const [border, setBorder] = useState('4');
  const [qrImage, setQrImage] = useState<string | null>(null);

  const generateQR = async () => {
    const payload = {
      type: qrType,
      data,
      email,
      subject,
      body,
      ssid,
      password,
      name,
      phone,
      vcardEmail,
      fill_color: fillColor,
      back_color: backColor,
      box_size: boxSize,
      border,
    };

    try {
      const response = await fetch(`${process.env.EXPO_PUBLIC_API_BASE_URL}/api/generate-qr/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const blob = await response.blob();
        const reader = new FileReader();
        reader.onloadend = () => {
          setQrImage(reader.result as string | null);
        };
        reader.readAsDataURL(blob);
      } else {
        Alert.alert('Error', 'Failed to generate QR code');
      }
    } catch (error) {
      Alert.alert('Error', (error as any)?.message || 'Unknown error');
    }
  };

  const renderInputs = () => {
    switch (qrType) {
      case 'url':
        return (
          <>
            <Text style={styles.sectionTitle}>URL Details</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter URL (e.g., https://example.com)"
              value={data}
              onChangeText={setData}
            />
          </>
        );
      case 'text':
        return (
          <>
            <Text style={styles.sectionTitle}>Text Details</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter text to encode in QR code"
              value={data}
              onChangeText={setData}
            />
          </>
        );
      case 'email':
        return (
          <>
            <Text style={styles.sectionTitle}>Email Details</Text>
            <TextInput
              style={styles.input}
              placeholder="Recipient Email Address"
              value={email}
              onChangeText={setEmail}
            />
            <TextInput
              style={styles.input}
              placeholder="Email Subject (optional)"
              value={subject}
              onChangeText={setSubject}
            />
            <TextInput
              style={styles.input}
              placeholder="Email Body (optional)"
              value={body}
              onChangeText={setBody}
            />
          </>
        );
      case 'wifi':
        return (
          <>
            <Text style={styles.sectionTitle}>Wi-Fi Details</Text>
            <TextInput
              style={styles.input}
              placeholder="Wi-Fi Network Name (SSID)"
              value={ssid}
              onChangeText={setSsid}
            />
            <TextInput
              style={styles.input}
              placeholder="Wi-Fi Password"
              value={password}
              onChangeText={setPassword}
            />
          </>
        );
      case 'vcard':
        return (
          <>
            <Text style={styles.sectionTitle}>Contact Details</Text>
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={styles.input}
              placeholder="Phone Number"
              value={phone}
              onChangeText={setPhone}
            />
            <TextInput
              style={styles.input}
              placeholder="Email Address"
              value={vcardEmail}
              onChangeText={setVcardEmail}
            />
          </>
        );
      default:
        return null;
    }
  };

  const background = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const inputBg = useThemeColor({ light: '#ffffff', dark: '#0b1220' }, 'background');
  const buttonBg = useThemeColor({ light: '#f3f4f6', dark: '#0f1724' }, 'background');

  return (
    <ScrollView style={[styles.container, { backgroundColor: background }]}> 
      <Text style={styles.title}>QR Code Generator</Text>
      <Text style={[styles.label, { color: textColor }]}>Select QR Code Type:</Text>
      <View style={styles.typeButtons}>
        {[
          { label: 'Plain Text', value: 'text' },
          { label: 'URL', value: 'url' },
          { label: 'Email', value: 'email' },
          { label: 'Wi-Fi', value: 'wifi' },
          { label: 'vCard', value: 'vcard' },
        ].map((type) => (
          <TouchableOpacity
            key={type.value}
            style={[styles.typeButton, qrType === type.value && styles.selectedTypeButton, { backgroundColor: buttonBg }]}
            onPress={() => setQrType(type.value)}
          >
            <Text style={[styles.typeButtonText, qrType === type.value && styles.selectedTypeButtonText, { color: textColor }]}>
              {type.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {renderInputs()}
      <Text style={[styles.label, { color: textColor }]}>QR Code Color:</Text>
      <TextInput
        style={[styles.input, { backgroundColor: inputBg, color: textColor }]}
        placeholder="black"
        value={fillColor}
        onChangeText={setFillColor}
      />
      <Text style={[styles.label, { color: textColor }]}>Background Color:</Text>
      <TextInput
        style={[styles.input, { backgroundColor: inputBg, color: textColor }]}
        placeholder="white"
        value={backColor}
        onChangeText={setBackColor}
      />
      <Text style={styles.label}>Box Size:</Text>
      <TextInput
        style={styles.input}
        placeholder="10"
        value={boxSize}
        onChangeText={setBoxSize}
        keyboardType="numeric"
      />
      <Text style={styles.label}>Border Size:</Text>
      <TextInput
        style={styles.input}
        placeholder="4"
        value={border}
        onChangeText={setBorder}
        keyboardType="numeric"
      />
      <Button title="Generate QR Code" onPress={generateQR} />
      {qrImage && <Image source={{ uri: qrImage }} style={styles.qrImage} />}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    color: 'black',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    fontWeight: 'bold',
  },
  sectionTitle: {
    color: 'black',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 10,
    textAlign: 'center',
  },
  typeButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  typeButton: {
    backgroundColor: '#f3f4f6',
    padding: 10,
    borderRadius: 5,
    margin: 5,
    minWidth: 80,
    alignItems: 'center',
  },
  selectedTypeButton: {
    backgroundColor: '#e5e7eb',
  },
  typeButtonText: {
    color: 'black',
    fontSize: 14,
  },
  selectedTypeButtonText: {
    fontWeight: 'bold',
  },
  picker: {
    color: 'black',
    backgroundColor: '#f3f4f6',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#ffffff',
    color: 'black',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  qrImage: {
    width: 250,
    height: 250,
    alignSelf: 'center',
    marginTop: 20,
    marginBottom: 50,
  },
});

export default QRGeneratorScreen;