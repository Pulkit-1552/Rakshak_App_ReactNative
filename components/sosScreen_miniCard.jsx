import { Text, TouchableOpacity } from "react-native";
import styles from "./styles";

export default function MiniCard({ title, subtitle, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.miniCard}>
      <Text style={styles.miniTitle}>{title}</Text>
      <Text style={styles.miniSubtitle}>{subtitle}</Text>
    </TouchableOpacity>
  );
}