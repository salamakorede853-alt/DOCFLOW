import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const green = "#174D3A";

function ActionCard({ title, subtitle, symbol }: { title: string; subtitle: string; symbol: string }) {
  return (
    <View style={styles.actionCard}>
      <View style={styles.symbol}><Text style={styles.symbolText}>{symbol}</Text></View>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardSubtitle}>{subtitle}</Text>
    </View>
  );
}

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>YOUR PERSONAL SPACE</Text>
            <Text style={styles.heading}>Everything important,{"\n"}in one place.</Text>
          </View>
          <View style={styles.avatar}><Text style={styles.avatarText}>D</Text></View>
        </View>

        <View style={styles.welcome}>
          <Text style={styles.welcomeLabel}>WELCOME TO DOCFLOW</Text>
          <Text style={styles.welcomeTitle}>STORE. UNDERSTAND. ACT.</Text>
          <Text style={styles.welcomeBody}>A calmer way to keep track of your documents and the things they require.</Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your workspace</Text>
          <Text style={styles.sectionHint}>GET STARTED</Text>
        </View>
        <View style={styles.grid}>
          <ActionCard symbol="▤" title="My Vault" subtitle="Keep important files together" />
          <ActionCard symbol="⌕" title="Ask DOCFLOW" subtitle="Understand your documents" />
          <ActionCard symbol="◷" title="Reminders" subtitle="Keep track of key dates" />
          <ActionCard symbol="＋" title="Add a document" subtitle="Build your personal vault" />
        </View>

        <View style={styles.note}>
          <Text style={styles.noteTitle}>Your privacy comes first</Text>
          <Text style={styles.noteBody}>Your documents are intended to stay private by default. Connect and verify your account before adding real files.</Text>
        </View>
        <Text style={styles.footer}>DOCFLOW · EARLY BUILD 0.1.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F7F5EF" },
  content: { padding: 22, paddingBottom: 40 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 12, marginBottom: 28 },
  eyebrow: { color: "#728078", fontSize: 10, letterSpacing: 2, fontWeight: "700", marginBottom: 9 },
  heading: { color: "#18231D", fontSize: 29, lineHeight: 35, fontWeight: "700" },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: "#E4EBDD", alignItems: "center", justifyContent: "center" },
  avatarText: { color: green, fontWeight: "700", fontSize: 18 },
  welcome: { backgroundColor: green, borderRadius: 22, padding: 22, marginBottom: 30 },
  welcomeLabel: { color: "#D4E5D6", fontSize: 10, letterSpacing: 1.7, fontWeight: "700", marginBottom: 12 },
  welcomeTitle: { color: "#FFFFFF", fontSize: 20, fontWeight: "800", letterSpacing: 0.5, marginBottom: 10 },
  welcomeBody: { color: "#E1EAE2", fontSize: 14, lineHeight: 21, maxWidth: 290 },
  sectionHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 14 },
  sectionTitle: { color: "#18231D", fontSize: 19, fontWeight: "700" },
  sectionHint: { color: "#89948C", fontSize: 9, letterSpacing: 1.4, fontWeight: "700" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  actionCard: { width: "48%", flexGrow: 1, minHeight: 142, backgroundColor: "#FFFFFF", borderRadius: 18, padding: 16, borderWidth: 1, borderColor: "#EAE9E1" },
  symbol: { width: 34, height: 34, borderRadius: 11, backgroundColor: "#EDF2E8", alignItems: "center", justifyContent: "center", marginBottom: 15 },
  symbolText: { color: green, fontSize: 19, fontWeight: "700" },
  cardTitle: { color: "#202B24", fontSize: 14, fontWeight: "700", marginBottom: 5 },
  cardSubtitle: { color: "#7A857D", fontSize: 11, lineHeight: 16 },
  note: { marginTop: 24, backgroundColor: "#EEF1E8", padding: 18, borderRadius: 16 },
  noteTitle: { color: green, fontSize: 14, fontWeight: "700", marginBottom: 6 },
  noteBody: { color: "#59675E", fontSize: 12, lineHeight: 18 },
  footer: { color: "#9AA29B", textAlign: "center", fontSize: 9, letterSpacing: 1.2, marginTop: 28 }
});
