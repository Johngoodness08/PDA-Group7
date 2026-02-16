import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { 
  Image, 
  ScrollView, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View, 
  Dimensions 
} from "react-native";

const { width } = Dimensions.get("window");

export default function ResultScreen() {
  const router = useRouter();
  
  // ✅ Data passed from your modified upload.tsx
  const { imageUri, disease, confidence, solution } = useLocalSearchParams();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 1. Header Area - Maintained Branding */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Diagnosis Result</Text>
      </View>

      <View style={styles.body}>
        {/* 2. Image Preview - Maintained Styling */}
        <View style={styles.imageCard}>
          <Image 
            source={{ uri: imageUri as string }} 
            style={styles.resultImage} 
          />
          <View style={styles.scanOverlay}>
            <MaterialCommunityIcons name="shield-check" size={30} color="white" />
          </View>
        </View>

        {/* 3. Integrated AI Data Card */}
        <View style={styles.infoCard}>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>AI Analysis Complete</Text>
          </View>
          
          <Text style={styles.label}>Detected Condition:</Text>
          <Text style={styles.diseaseTitle}>{disease || "Healthy Leaf"}</Text>

          <View style={styles.divider} />

          {/* Dynamic Confidence Progress Bar */}
          <View style={styles.statsRow}>
            <Text style={styles.label}>Prediction Confidence:</Text>
            <Text style={styles.confidencePercentage}>{confidence || "0%"}</Text>
          </View>
          <View style={styles.progressBarBg}>
            <View 
              style={[
                styles.progressBarFill, 
                { width: (confidence as string) || "0%" }
              ]} 
            />
          </View>

          {/* Treatment/Solution Section */}
          <View style={styles.solutionContainer}>
            <View style={styles.solutionHeader}>
              <Ionicons name="leaf" size={20} color="#2e7d32" />
              <Text style={styles.solutionTitle}>Recommended Treatment</Text>
            </View>
            <Text style={styles.solutionContent}>
              {solution || "Continue standard watering and soil monitoring practices."}
            </Text>
          </View>
        </View>

        {/* 4. Action Button */}
        <TouchableOpacity 
          style={styles.actionBtn} 
          onPress={() => router.replace("/(tabs)")}
        >
          <Text style={styles.actionBtnText}>Done</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F7F5" },
  header: {
    backgroundColor: "#006d38",
    height: 120,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  backBtn: { padding: 8, backgroundColor: "rgba(255,255,255,0.2)", borderRadius: 20 },
  headerTitle: { color: "white", fontSize: 20, fontWeight: "bold", marginLeft: 15 },
  body: { padding: 20, marginTop: -40 },
  imageCard: {
    width: "100%",
    height: 280,
    borderRadius: 25,
    overflow: "hidden",
    backgroundColor: "#ddd",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    marginBottom: 20,
  },
  resultImage: { width: "100%", height: "100%", resizeMode: "cover" },
  scanOverlay: { position: "absolute", top: 20, right: 20 },
  infoCard: { backgroundColor: "white", borderRadius: 25, padding: 25, elevation: 3 },
  statusBadge: {
    backgroundColor: "#E8F5E9",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 15,
    alignSelf: "flex-start",
    marginBottom: 15,
  },
  statusText: { color: "#2e7d32", fontSize: 12, fontWeight: "bold" },
  label: { fontSize: 12, color: "#777", textTransform: "uppercase", letterSpacing: 1, marginBottom: 5 },
  diseaseTitle: { fontSize: 24, fontWeight: "bold", color: "#1B5E20", marginBottom: 20 },
  divider: { height: 1, backgroundColor: "#EEE", marginBottom: 20 },
  statsRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  confidencePercentage: { fontSize: 18, fontWeight: "bold", color: "#00C853" },
  progressBarBg: { height: 10, backgroundColor: "#E0E0E0", borderRadius: 5, overflow: "hidden", marginBottom: 25 },
  progressBarFill: { height: "100%", backgroundColor: "#00C853", borderRadius: 5 },
  solutionContainer: { backgroundColor: "#F9FBF9", borderWidth: 1, borderColor: "#E8F5E9", borderRadius: 15, padding: 15 },
  solutionHeader: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  solutionTitle: { fontSize: 16, fontWeight: "bold", color: "#2e7d32", marginLeft: 8 },
  solutionContent: { fontSize: 14, color: "#555", lineHeight: 22 },
  actionBtn: { marginTop: 30, backgroundColor: "#00C853", height: 60, borderRadius: 15, justifyContent: "center", alignItems: "center", elevation: 5 },
  actionBtnText: { color: "white", fontSize: 18, fontWeight: "bold" },
});
