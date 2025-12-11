import { Text, TouchableOpacity } from "react-native";
import styles from "./styles";

export default function QuickAction({ label, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.quickBtn}>
      <Text style={styles.quickText}>{label}</Text>
    </TouchableOpacity>
  );
}