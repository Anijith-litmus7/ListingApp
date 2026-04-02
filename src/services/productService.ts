import axios from "axios";

export const getProducts = async () => {
  try {
    const response = await axios.get("https://dummyjson.com/products");
    return response.data.products;
  } catch (error) {
    console.error(error);
  }
};
