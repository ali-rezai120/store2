import { useEffect, useState } from "react";
import { TailSpin } from "react-loader-spinner";
import toast, { Toaster } from "react-hot-toast";
import { FaShoppingCart, FaStar, FaUser } from "react-icons/fa";
import styles from "./ProductsPage.module.css";
import { getData } from "../../utils/httpReq";
import { text } from "../../utils/string";

function ProductsPage({ filtered }) {
  const [products, setProducts] = useState([]);
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    const allProducts = async () => {
      try {
        setLoader(true);
        const data = await getData("products");
        setProducts(data);
        setLoader(false);
      } catch (error) {
        toast.error("Not found data!");
      }
    };

    allProducts();
  }, []);

  return (
    <>
      <div className={styles.products}>
        {loader ? (
          <TailSpin
            visible={true}
            height="200"
            width="200"
            color="#2465f7"
            ariaLabel="tail-spin-loading"
            radius="1"
            wrapperStyle={{}}
            wrapperClass=""
          />
        ) : (
          <>
            {filtered?.map((product) => (
              <div className={styles.product} key={product.id}>
                <img src={product.image} />
                <h4>{text(product.title)}</h4>
                <div className={styles.price}>
                  <p>$ {product.price}</p>
                  <button>
                    Buy
                    <FaShoppingCart />
                  </button>
                </div>
                <div className={styles.rate}>
                  <FaStar />
                  <span>{product.rating.rate}</span>
                </div>
                <div className={styles.count}>
                  <FaUser />
                  <span>{product.rating.count}</span>
                </div>
              </div>
            ))}
          </>
        )}
        <Toaster />
      </div>
    </>
  );
}

export default ProductsPage;
