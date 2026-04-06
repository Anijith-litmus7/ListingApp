import { StyleSheet, View, FlatList } from "react-native";
import React, { useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { useAppDispatch,useAppSelector } from "../redux/store/hooks";
import { fetchProducts } from "../redux/slices/productSlice";


const HomeScreen = () => {
  const dispatch = useAppDispatch();
  const {products,loading,error} = useAppSelector((state)=>state.products);
  useEffect(() => {
    dispatch(fetchProducts());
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
