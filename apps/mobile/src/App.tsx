import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { OpportunityTile } from "./components/OpportunityTile";

const sample = [
  {
    id: "1",
    title: "DU Marketing Case Challenge",
    organizer: "Enactus DU",
    score: 86,
    deadline: "2026-05-10"
  },
  {
    id: "2",
    title: "Fintech Internship Sprint",
    organizer: "Paytm",
    score: 82,
    deadline: "2026-05-08"
  }
];

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <View style={styles.header}>
          <Text style={styles.title}>Campus Opportunities</Text>
          <Text style={styles.subtitle}>Recommended for DU + Gurgaon</Text>
        </View>
        <FlatList
          data={sample}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <OpportunityTile item={item} />}
          contentContainerStyle={{ gap: 12, paddingBottom: 24 }}
        />
        <StatusBar style="light" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0b1320",
    paddingHorizontal: 16
  },
  header: {
    marginBottom: 16,
    marginTop: 8
  },
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "700"
  },
  subtitle: {
    color: "#94a3b8",
    marginTop: 4
  }
});
