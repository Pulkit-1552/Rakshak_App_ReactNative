import { Alert, Linking, Platform, Share, Text, TouchableOpacity, Vibration, View } from "react-native";
import styles from "./styles";
import { useMemo, useState } from "react";
import * as Location from 'expo-location';
import QuickAction from "./sosScreen_quickActionTabs";
import MiniCard from "./sosScreen_miniCard";

export default function SosScreen({ contacts }) {
  const [busy, setBusy] = useState(false);
  const [lastLocation, setLastLocation] = useState(null);

  const primaryContact = useMemo(() => contacts.find((c) => c.primary) || contacts[0], [contacts]);

  const getLocationText = (loc) => {
    if (!loc) return '';
    const { latitude, longitude } = loc.coords;
    const maps = `https://maps.google.com/?q=${latitude},${longitude}`;
    return `I need help! My live location: ${latitude.toFixed(5)}, ${longitude.toFixed(5)} \n${maps}`;
  };

  const acquireLocation = async () => {
    setBusy(true);
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission needed', 'Location permission is required to send your location.');
        return null;
      }
      const location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Highest });
      setLastLocation(location);
      return location;
    } catch (e) {
      Alert.alert('Location error', String(e?.message || e));
      return null;
    } finally {
      setBusy(false);
    }
  };

  const callPrimary = async () => {
    if (!primaryContact) return Alert.alert('No contact', 'Add a primary contact first.');
    const url = `tel:${primaryContact.phone}`;
    const supported = await Linking.canOpenURL(url);
    if (supported) Linking.openURL(url); else Alert.alert('Cannot place call');
  };

  const sendWhatsApp = async () => {
    const loc = lastLocation || await acquireLocation();
    const text = encodeURIComponent(getLocationText(loc));
    const phone = primaryContact?.phone || '';
    const wa = phone ? `whatsapp://send?phone=${phone}&text=${text}` : `whatsapp://send?text=${text}`;
    const ok = await Linking.canOpenURL('whatsapp://send');
    if (!ok) return Alert.alert('WhatsApp not installed');
    Linking.openURL(wa);
  };

  const sendSMS = async () => {
    const loc = lastLocation || await acquireLocation();
    const text = encodeURIComponent(getLocationText(loc));
    const phone = primaryContact?.phone || '';
    const url = Platform.select({ ios: `sms:${phone}&body=${text}`, android: `sms:${phone}?body=${text}` });
    const supported = await Linking.canOpenURL(url);
    if (supported) Linking.openURL(url); else Alert.alert('SMS not supported');
  };

  const shareSheet = async () => {
    const loc = lastLocation || await acquireLocation();
    const message = getLocationText(loc) || 'I need help!';
    try { await Share.share({ message }); } catch (e) { Alert.alert('Share error', String(e)); }
  };

  const vibrateAlarm = () => {

    Vibration.vibrate([0, 600, 150, 600, 150, 600, 150, 600, 150, 600], true);
    Alert.alert('Alarm On', 'Vibration alarm is active. Press OK to stop.', [
      { text: 'Stop', style: 'destructive', onPress: () => Vibration.cancel() },
    ]);
  };

  const imSafe = async () => {
    const message = 'I am safe now. Thank you for checking!';
    try { await Share.share({ message }); } catch {}
  };

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Emergency SOS</Text>
        <Text style={styles.cardSubtitle}>Press and hold to trigger</Text>
        <TouchableOpacity
          activeOpacity={0.9}
          onLongPress={shareSheet}
          style={styles.sosButton}
          disabled={busy}
        >
          <Text style={styles.sosText}>{busy ? 'Getting location…' : 'SOS'}</Text>
        </TouchableOpacity>
        <View style={styles.quickRow}>
          <QuickAction label="Call" onPress={callPrimary} />
          <QuickAction label="WhatsApp" onPress={sendWhatsApp} />
          <QuickAction label="SMS" onPress={sendSMS} />
          <QuickAction label="Share" onPress={shareSheet} />
        </View>
        {primaryContact ? (
          <Text style={styles.primaryText}>Primary: {primaryContact.name} · {primaryContact.phone}</Text>
        ) : (
          <Text style={styles.warnText}>Add an emergency contact to enable quick actions.</Text>
        )}
      </View>

      <View style={styles.rowCards}>
        <MiniCard title="Vibration Alarm" subtitle="Draw attention" onPress={vibrateAlarm} />
        <MiniCard title="I'm Safe" subtitle="Notify contacts" onPress={imSafe} />
      </View>

      <View style={styles.helper}>
        <Text style={styles.helperText}>Tip: Long-press the big SOS button to open the share sheet with your live location.</Text>
      </View>
    </View>
  );
}


