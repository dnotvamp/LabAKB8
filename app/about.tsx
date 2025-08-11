import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function About() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Tentang Aplikasi</Text>
      <Text style={styles.text}>
        Aplikasi ini dibuat untuk memenuhi tugas mata kuliah. Tujuan aplikasi ini
        adalah untuk mempraktikkan penggunaan Expo Router dengan navigasi tab bar.
      </Text>

      <Text style={styles.subtitle}>Fungsi Halaman:</Text>
      <View style={styles.list}>
        <Text style={styles.listItem}>• Home: Menampilkan informasi tentang Universitas Muhammadiyah Makassar beserta gambar pendukung.</Text>
        <Text style={styles.listItem}>• About: Menjelaskan tujuan pembuatan aplikasi dan fungsi tiap halaman.</Text>
        <Text style={styles.listItem}>• Profil: Menampilkan data diri pembuat aplikasi beserta foto profil.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#f9f9f9" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10, color: "#222" },
  subtitle: { fontSize: 18, fontWeight: "bold", marginTop: 15, marginBottom: 8 },
  text: { fontSize: 16, textAlign: "justify", lineHeight: 22, color: "#444" },
  list: { marginTop: 5 },
  listItem: { fontSize: 16, marginBottom: 5, color: "#444", lineHeight: 22 },
});
