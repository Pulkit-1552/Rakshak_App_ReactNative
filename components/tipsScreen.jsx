import { Text, View } from "react-native";
import styles from "./styles.jsx";

export default function TipsScreen() {
  const tips = [
    'Share your live location with a trusted contact when traveling alone.',
    'Keep your phone charged and mobile data on in unfamiliar areas.',
    'Trust your instincts—leave situations that feel unsafe.',
    'Use brightly lit, populated routes. Avoid shortcuts at night.',
    'Keep emergency numbers on speed dial and easily accessible.'
  ];
  return (
    <View style={styles.screen}>
      <View style={styles.card}> 
        <Text style={styles.cardTitle}>Safety Tips</Text>
        {tips.map((t, i) => (
          <View key={i} style={styles.tipRow}>
            <View style={styles.bullet} />
            <Text style={styles.tipText}>{t}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}