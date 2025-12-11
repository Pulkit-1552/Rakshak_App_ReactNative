import { View,Text } from "react-native";
import styles from "./styles";

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.appTitle}>RAKSHAK</Text>
      <Text style={styles.appSubtitle}>Your safety, one tap away</Text>
    </View>
  );
}