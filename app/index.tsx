import { View, Text, Image, ScrollView, StyleSheet } from "react-native";

export default function Home() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Universitas Muhammadiyah Makassar</Text>
      <Image source={require("../assets/images/unismuh.jpg")} style={styles.image} />
      <Text style={styles.text}>
        Universitas Muhammadiyah Makassar (Unismuh Makassar) adalah perguruan
        tinggi swasta yang berlokasi di Makassar, Sulawesi Selatan. Kampus ini
        memiliki berbagai fakultas dan program studi untuk mendukung pendidikan
        berkualitas dan pengembangan karakter Islami.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: "center", backgroundColor: "#f9f9f9" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15, textAlign: "center", color: "#222" },
  image: {
    width: 300,
    height: 200,
    marginBottom: 20,
    borderRadius: 15,
    resizeMode: "cover",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  text: { fontSize: 16, textAlign: "justify", lineHeight: 22, color: "#444" },
});
