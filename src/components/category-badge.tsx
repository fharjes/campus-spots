import { Category } from "@/data/spots";
import { StyleSheet, Text, View } from "react-native";

interface Props {
  category: Category;
}

const CATEGORY_COLORS: Record<Category, string> = {
  sight: "#FDE68A",
  food: "#FDBA74",
  park: "#86EFAC",
  museum: "#C4B5FD",
  campus: "#93C5FD",
  shop: "#F9A8D4",
  entertainment: "#FCA5A5",
  other: "#E5E7EB",
};

export function CategoryBadge({ category }: Props) {
  return (
    <View style={[styles.card, { backgroundColor: CATEGORY_COLORS[category]}]}>
        <Text style={styles.text}>{category}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 12,
    },
    text: {

    },
});