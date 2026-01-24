import { StyleSheet, Text, View, Button, TouchableOpacity, Alert } from "react-native";
import { useThemeColor } from '@/hooks/use-theme-color';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

const Scanner = () => {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const navigation = useNavigation();
  const background = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');

  if (!permission) {
    // Camera permissions are still loading.
    return <View style={[styles.container, { backgroundColor: background }]}><Text style={[styles.text, { color: textColor }]}>Loading camera...</Text></View>;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={[styles.container, { backgroundColor: background }]}> 
        <Text style={[styles.message, { color: textColor }]}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="Grant Permission" />
      </View>
    );
  }

  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    setScanned(true);
    Alert.alert(
      `Bar code with type ${type} and data ${data} has been scanned!`,
      '',
      [
        {
          text: 'Scan Again',
          onPress: () => setScanned(false),
          style: 'default',
        },
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
          style: 'default',
        },
      ]
    );
  };

  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

  const scanFromImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      Alert.alert('Permission required', 'Permission to access media library is required!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
      base64: true,
    });

    if (!result.canceled) {
      const imageUri = result.assets[0].uri;
      const base64 = result.assets[0].base64;

      try {
        const response = await fetch(`${process.env.EXPO_PUBLIC_API_BASE_URL}/api/decode-qr/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            image: `data:image/png;base64,${base64}`,
          }),
        });

        const data = await response.json();
        if (response.ok) {
          Alert.alert('Success', `QR code scanned and saved! Data: ${data.data}`);
          navigation.goBack();
        } else {
          Alert.alert('Error', data.error || 'Failed to decode QR code');
        }
      } catch (error) {
        Alert.alert('Error', 'Failed to scan QR code from image');
      }
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: background }]}> 
      <CameraView style={styles.camera} 
        facing={facing}
        barcodeScannerSettings={{
        barcodeTypes: ["qr"],
      }}
      onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
      />
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
          <Ionicons name="camera-reverse" size={24} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={scanFromImage}>
          <Ionicons name="image" size={24} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    flex: 0.1,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    margin: 64,
  },
  button: {
    flex: 1,
    alignSelf: 'flex-end',
    alignItems: 'center',
    backgroundColor: '#000',
    padding: 10,
    borderRadius: 28,
    marginHorizontal: 12,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'black',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
    color: 'black',
    fontSize: 18,
  },
});

export default Scanner;
