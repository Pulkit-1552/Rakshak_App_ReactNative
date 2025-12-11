import { Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";

export default function TabBar({ tab, setTab }) {
  const items = [
    { key: 'SOS', label: 'SOS' },
    { key: 'Contacts', label: 'Contacts' },
    { key: 'Tips', label: 'Tips' },
  ];
  return (
    <View style={styles.tabbar}>
      {items.map((it) => (
        <TouchableOpacity key={it.key} style={[styles.tabItem, tab === it.key && styles.tabItemActive]} onPress={() => setTab(it.key)}>
          <Text style={[styles.tabLabel, tab === it.key && styles.tabLabelActive]}>{it.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}