import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import styles from "./Home.module.css";
import Layout from "../layout/Layout";
import FilterPage from "../module/FilterPage";
import ProductsPage from "../module/ProductsPage";
import { getData } from "../../utils/httpReq";

function Home() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    "All",
    "Electronics",
    "Jewelery",
    "Men's Clothing",
    "Women's Clothing",
  ];

  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("search")?.toLowerCase() || "";
  const categoryQuery = searchParams.get("category")?.toLowerCase() || "all";

  useEffect(() => {
    const allProducts = async () => {
      try {
        const data = await getData("products");
        setProducts(data);
        setFiltered(data);
      } catch (error) {
        console.log(error);
      }
      const filteredList = products.filter((product) => {
        const matchCategory =
          categoryQuery === "all" ||
          product.category.toLowerCase() === categoryQuery;
        const matchSearch = product.title.toLowerCase().includes(searchQuery);
        return matchCategory && matchSearch;
      });
      setFiltered(filteredList);
    };

    allProducts();
  }, [products, searchQuery, categoryQuery]);

  const filterdProducts = () => {
    const query = search.trim().toLowerCase();
    const selectedCategory = activeCategory.toLowerCase();

    let result = products;

    if (selectedCategory !== "all") {
      result = result.filter(
        (p) => p.category.toLowerCase() === selectedCategory
      );
    }

    if (query) {
      result = result.filter((p) => p.title.toLowerCase().includes(query));
    }

    setFiltered(result);
  };

  const searchHandler = () => {
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      newParams.set("search", search);
      return newParams;
    });
    if (!search) {
      // حذف پارامتر سرچ
      setSearchParams((prev) => {
        const newParams = new URLSearchParams(prev);
        newParams.delete("search");
        return newParams;
      });
      return;
    }
    filterdProducts();
  };

  const filterHandler = (e) => {
    const text = e.target.innerText.toLowerCase();
    setActiveCategory(text);

    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);

      if (text === "all") {
        newParams.delete("category");
      } else {
        newParams.set("category", text);
      }

      return newParams;
    });

    filterdProducts();
  };

  const handleClick = (e, category) => {
    setActiveCategory(category.toLowerCase());
    filterHandler(e);
  };

  return (
    <Layout>
      <div className={styles.search}>
        <h1>Shop</h1>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={searchHandler}>
          <FaSearch />
        </button>
      </div>
      <div className={styles.store}>
        <ProductsPage filtered={filtered} />
        <FilterPage
          filterHandler={filterHandler}
          categories={categories}
          activeCategory={activeCategory}
          handleClick={handleClick}
        />
      </div>
    </Layout>
  );
}

export default Home;
