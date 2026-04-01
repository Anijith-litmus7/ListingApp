import { StyleSheet, Text, View, FlatList } from "react-native";
import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

interface Product {
  id: number;
  thumbnail: string;
  title: string;
  price: number;
  rating: number;
}

const HomeScreen = () => {
  const [products, setProducts] = useState<Product[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      // using fetch API
      // fetch("https://dummyjson.com/products")
      //   .then((res) => res.json())
      //   .then((data) => setProducts(data.products))
      //   .catch((err) => console.log(err));

      // using axios
      try {
        const response = await axios.get("https://dummyjson.com/products");
        setProducts(response.data.products);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);
  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ProductCard item={item} />}
        contentContainerStyle={{ paddingVertical: 10, paddingHorizontal: 10 }}
        columnWrapperStyle={{
          justifyContent: "space-between",
          gap: 10,
          marginBottom: 10,
        }}
      />
    </View>
  );
};
1;
export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
});
