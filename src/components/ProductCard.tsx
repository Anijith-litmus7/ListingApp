import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

interface Product {
  thumbnail: string;
  title: string;
  price: number;
  rating: number;
}

const ProductCard = ({ item }: { item: Product }) => {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.thumbnail }} style={styles.image} />

      <Text style={styles.title} numberOfLines={2}>
        {item.title}
      </Text>

      <Text style={styles.price}>₹ {item.price}</Text>

      <Text style={styles.rating}>⭐ {item.rating}</Text>
    </View>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    elevation: 3,
    flex: 1,
    padding: 10,
  },
  image: {
    width: "100%",
    height: 130,
    resizeMode: "contain",
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    marginVertical: 5,
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "green",
  },
  rating: {
    fontSize: 12,
    color: "gray",
  },
});
