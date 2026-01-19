import { Link } from 'expo-router';
import { StyleSheet, Text, View } from "react-native";

const Scanner = () => {
    return (
        <View style={styles.screen}>
            <Text style={styles.text}> This is the Scanner Screen </Text>
            <Link href="/" style={{ color: 'blue', fontSize: 18 }}>Back to Home</Link>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#222',
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        color: 'white',
        fontSize: 20,
    }
})

export default Scanner;