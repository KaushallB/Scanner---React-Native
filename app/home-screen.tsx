import EventList from "@/components/events/event-list";
import { useNavigation } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { Button, StyleSheet, Text, Image, View, Modal, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useThemeColor } from '@/hooks/use-theme-color';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import { Share, Linking } from 'react-native';
import * as FileSystem from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';

const HomeScreen = () => {
  type Detail = { label: string; value: string };
  type QRCode = { id: number; qr_image: string; qr_type: string; data: string };

  const [data, setData] = useState<any[]>([]);
  const [qrCodes, setQrCodes] = useState<QRCode[]>([]);
  const [refresh, setRefresh] = useState(false);
  const [selectedQR, setSelectedQR] = useState<QRCode | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [qrLoading, setQrLoading] = useState(false);

  const navigation = useNavigation<any>();

  const handleRefresh = () => {
    console.log("refreshing");
    setRefresh((prevState) => !prevState);
  };

  const background = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const itemBg = useThemeColor({ light: '#f3f4f6', dark: '#0f1724' }, 'background');
  const muted = useThemeColor({}, 'icon');
  useEffect(() => {
    fetchData();
  }, [refresh]);

  useFocusEffect(
    useCallback(() => {
      fetchQRCodes();
    }, [])
  );

  const fetchData = async () => {
    try {
      const response = await fetch(
        `${process.env.EXPO_PUBLIC_API_BASE_URL}/api/events/`,
      );
      const data = await response.json();
      console.log("Data parsed:", data);
      setData(data);
    } catch (error) {
      console.error("Fetch error:", error);
      setData([]);
    }
  };

  const fetchQRCodes = async () => {
    if (qrLoading) return; // Prevent duplicate calls
    setQrLoading(true);
    try {
      const response = await fetch(
        `${process.env.EXPO_PUBLIC_API_BASE_URL}/api/qrcodes/`,
      );
      const qrData = await response.json();
      setQrCodes(qrData);
    } catch (error) {
      console.error("QR Fetch error:", error);
      setQrCodes([]);
    } finally {
      setQrLoading(false);
    }
  };

  const openQRModal = (qr: QRCode) => {
    setSelectedQR(qr);
    setModalVisible(true);
  };

  const shareQR = async () => {
    if (selectedQR) {
      const imageUri = selectedQR.qr_image;
      try {
        await Share.share({
          message: `Check out this QR code: ${selectedQR.qr_type}`,
          url: imageUri,
        });
      } catch (error) {
        Alert.alert('Error', 'Failed to share QR code');
      }
    }
  };

  const openQR = async () => {
    if (selectedQR) {
      try {
        await Linking.openURL(selectedQR.data);
      } catch (error) {
        Alert.alert('Cannot open', 'This QR code type cannot be opened directly');
      }
    }
  };

  const saveToGallery = async () => {
    if (selectedQR) {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission required', 'Permission to access media library is required!');
        return;
      }
      try {
        const fileUri = (FileSystem as any).documentDirectory + 'temp_qr.png';
        const downloadResult = await (FileSystem as any).downloadAsync(selectedQR.qr_image, fileUri);
        await MediaLibrary.saveToLibraryAsync(downloadResult.uri);
        Alert.alert('Success', 'QR code saved to gallery!');
      } catch (error) {
        Alert.alert('Error', 'Failed to save QR code');
      }
    }
  };

  const deleteQR = async () => {
    if (selectedQR) {
      Alert.alert(
        'Delete QR Code',
        'Are you sure you want to delete this QR code?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: async () => {
              try {
                const response = await fetch(
                  `${process.env.EXPO_PUBLIC_API_BASE_URL}/api/qrcodes/${selectedQR!.id}/`,
                  { method: 'DELETE' }
                );
                if (response.ok) {
                  setModalVisible(false);
                  fetchQRCodes(); // Refresh the list
                } else {
                  Alert.alert('Error', 'Failed to delete QR code');
                }
              } catch (error) {
                Alert.alert('Error', 'Failed to delete QR code');
              }
            },
          },
        ]
      );
    }
  };

  const parseQRData = (type: string, data: string): { displayType: string; details: Detail[] } => {
    const upperType = type.toUpperCase();
    let details: Detail[] = [];

    switch (type.toLowerCase()) {
      case 'vcard':
        const lines = data.split('\n');
        lines.forEach((line: string) => {
          if (line.startsWith('FN:')) details.push({ label: 'Name', value: line.substring(3) });
          else if (line.startsWith('TEL:')) details.push({ label: 'Phone', value: line.substring(4) });
          else if (line.startsWith('EMAIL:')) details.push({ label: 'Email', value: line.substring(6) });
          else if (line.startsWith('ORG:')) details.push({ label: 'Organization', value: line.substring(4) });
        });
        break;
      case 'wifi':
        const wifiMatch = data.match(/S:(.*?);T:(.*?);P:(.*?);;/);
        if (wifiMatch) {
          details.push({ label: 'SSID', value: wifiMatch[1] });
          details.push({ label: 'Security', value: wifiMatch[2] });
          details.push({ label: 'Password', value: wifiMatch[3] });
        }
        break;
      case 'url':
        details.push({ label: 'URL', value: data });
        break;
      case 'email':
        details.push({ label: 'Email', value: data });
        break;
      case 'text':
        details.push({ label: 'Text', value: data });
        break;
      case 'scanned':
        // Try to detect type
        if (data.startsWith('http')) {
          details.push({ label: 'URL', value: data });
        } else if (data.startsWith('mailto:')) {
          details.push({ label: 'Email', value: data.substring(7) });
        } else if (data.startsWith('WIFI:')) {
          details.push({ label: 'WiFi', value: data });
        } else if (data.includes('BEGIN:VCARD')) {
          details.push({ label: 'VCard', value: data });
        } else {
          details.push({ label: 'Data', value: data });
        }
        break;
    }

    return { displayType: upperType, details };
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Button
        onPress={() => navigation.navigate("QRGenerator")}
        title="Generate QR Code"
      />
      <EventList data={data} onRefresh={handleRefresh} />
      {qrCodes.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>QR Codes</Text>
          {qrCodes.map((qr) => {
            const { displayType, details } = parseQRData(qr.qr_type, qr.data);
            return (
              <TouchableOpacity key={qr.id} style={styles.item} onPress={() => openQRModal(qr)}>
                <View style={styles.itemContent}>
                  <View style={styles.textContainer}>
                    <Text style={styles.itemType}>{displayType}</Text>
                    {details.slice(0, 2).map((detail, index) => (
                      <Text key={index} style={styles.itemDetail}>
                        {detail.label}: {detail.value.length > 20 ? detail.value.substring(0, 20) + '...' : detail.value}
                      </Text>
                    ))}
                  </View>
                  <Image source={{ uri: qr.qr_image }} style={styles.qrImage} />
                </View>
              </TouchableOpacity>
            );
          })}
        </>
      )}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedQR && (() => {
              const { displayType, details } = parseQRData(selectedQR.qr_type, selectedQR.data);
              return (
                <>
                  <Text style={styles.modalTitle}>{displayType} QR Code</Text>
                  {console.log(selectedQR.qr_image)}
                  <Image source={{ uri: selectedQR.qr_image }} style={styles.modalQR} />
                  <View style={styles.modalDetails}>
                    {details.map((detail, index) => (
                      <Text key={index} style={styles.modalDetailText}>
                        {detail.label}: {detail.value}
                      </Text>
                    ))}
                  </View>
                  <View style={styles.modalButtons}>
                    {(selectedQR.qr_type === 'url' || selectedQR.qr_type === 'email') && (
                      <TouchableOpacity style={styles.modalButton} onPress={openQR}>
                        <Text style={styles.modalButtonText}>Open</Text>
                      </TouchableOpacity>
                    )}
                    <TouchableOpacity style={styles.modalButton} onPress={shareQR}>
                      <Text style={styles.modalButtonText}>Share</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.modalButton} onPress={saveToGallery}>
                      <Text style={styles.modalButtonText}>Save</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.modalButton, styles.deleteButton]} onPress={deleteQR}>
                      <Text style={styles.modalButtonText}>Delete</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.modalButton} onPress={() => setModalVisible(false)}>
                      <Text style={styles.modalButtonText}>Close</Text>
                    </TouchableOpacity>
                  </View>
                </>
              );
            })()}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  homeBox: {
    margin: 20,
    borderRadius: 10,
    alignItems: "center",
  },

  menuButton: {
    alignSelf: "flex-start",
    marginBottom: 10,
  },

  menuText: {
    color: "black",
    fontSize: 18,
  },

  text: {
    color: "black",
    fontSize: 20,
    marginBottom: 10,
  },

  sectionTitle: {
    color: "black",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
    textAlign: "center",
  },
  list: {
    flex: 1,
    marginHorizontal: 20,
  },
  item: {
    backgroundColor: "#f3f4f6",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
  itemType: {
    color: "black",
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  itemDetail: {
    color: "#4b5563",
    fontSize: 12,
    marginTop: 2,
  },
  qrImage: {
    width: 60,
    height: 60,
    marginLeft: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 10,
    width: '90%',
    maxWidth: 400,
  },
  modalTitle: {
    color: '#111827',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    textTransform: 'uppercase',
  },
  modalQR: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalDetails: {
    marginBottom: 20,
  },
  modalDetailText: {
    color: '#111827',
    fontSize: 14,
    marginBottom: 5,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  modalButton: {
    backgroundColor: '#e5e7eb',
    padding: 10,
    borderRadius: 5,
    minWidth: 80,
    alignItems: 'center',
  },
  deleteButton: {
    backgroundColor: '#fca5a5',
  },
  modalButtonText: {
    color: '#111827',
    fontSize: 16,
  },
});

export default HomeScreen;
