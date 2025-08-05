import { useEffect, useState } from "react";
import Spinner from "../components/Spinner";
import Product from "../components/Product";

const Home = () => {
  const API_URL = "https://fakestoreapi.com/products";
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(null);

  async function fetchProducts() {
    setLoading(true);

    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      console.log("data", data);
      setProducts(data);
    } catch (error) {
      console.log("error while fetching products");
      console.log(error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="w-11/12 max-w-[1080px] mx-auto h-auto mt-9 ">
      {loading ? (
        <div className="w-full h-[90vh]  flex items-center justify-center mx-auto">
          <Spinner />
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => {
            return <Product product={product} key={product.id} />;
          })}
        </div>
      ) : (
        <div>No data found</div>
      )}
    </div>
  );
};

export default Home;
