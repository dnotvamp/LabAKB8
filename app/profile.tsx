import { View, Text, Image, StyleSheet } from "react-native";

export default function Profil() {
  return (
    <View style={styles.container}>
      <Image source={require("../assets/images/profile.png")} style={styles.image} />
      <Text style={styles.name}>Muh Fadhil Ahmad</Text>
      <Text style={styles.text}>NIM: 105841109722</Text>
      <Text style={styles.text}>Kelas: 6C</Text>
      <Text style={styles.text}>Jurusan: Teknik Informatika</Text>
      <Text style={styles.text}>Fakultas: Teknik</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20, backgroundColor: "#f9f9f9" },
  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: "#0066cc",
  },
  name: { fontSize: 20, fontWeight: "bold", marginBottom: 10, color: "#222" },
  text: { fontSize: 16, marginBottom: 5, color: "#444" },
});
