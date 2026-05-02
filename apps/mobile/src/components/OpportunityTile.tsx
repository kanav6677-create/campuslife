import { Pressable, StyleSheet, Text, View } from "react-native";

type Item = {
  title: string;
  organizer: string;
  score: number;
  deadline: string;
};

export const OpportunityTile = ({ item }: { item: Item }) => {
  return (
    <Pressable style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.score}>{item.score}</Text>
      </View>
      <Text style={styles.org}>{item.organizer}</Text>
      <Text style={styles.deadline}>Deadline: {item.deadline}</Text>
      <View style={styles.actions}>
        <Text style={styles.action}>Bookmark</Text>
        <Text style={styles.action}>Applied</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderColor: "rgba(255,255,255,0.15)",
    borderWidth: 1,
    borderRadius: 18,
    padding: 14
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  title: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
    flex: 1,
    paddingRight: 8
  },
  org: {
    color: "#cbd5e1",
    marginTop: 4
  },
  score: {
    color: "#7dd3fc",
    fontWeight: "700"
  },
  deadline: {
    color: "#fde68a",
    marginTop: 8,
    fontSize: 12
  },
  actions: {
    marginTop: 10,
    flexDirection: "row",
    gap: 14
  },
  action: {
    color: "#93c5fd",
    fontSize: 12
  }
});
