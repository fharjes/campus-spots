import { SpotCard } from "@/components/spot-card";
import { Category, CATEGORY_EMOJI, SPOTS } from "@/data/spots";
import { ScrollView, StyleSheet, Text } from "react-native";

const categories: Category[] = [
  "sight",
  "food",
  "park",
  "museum",
  "campus",
  "shop",
  "entertainment",
  "other"
];

export default function Index() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.subtitle}>{SPOTS.length} places worth visiting</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsContainer}>
        {categories.map((category) => (
          <Text key={category}>
            {CATEGORY_EMOJI[category]} {category}
          </Text>
        ))}
      </ScrollView>
      <Text>
        {categories.map((category) => {
          const count = SPOTS.filter((spot) => spot.category === category).length;

          return `${count} ${category}`;
        }).join(" · ")}
      </Text>
      {SPOTS.map((spot) => (
        <SpotCard key={spot.id} spot={spot} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f6f6f4",
  },
  content: {
    padding: 16,
  },
  subtitle: {
    marginBottom: 16,
    color: "#666",
  },
  chipsContainer: {
    marginBottom: 16,
  },
});