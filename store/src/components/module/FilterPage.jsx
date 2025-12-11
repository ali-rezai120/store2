import { FaSliders } from "react-icons/fa6";
import styles from "./FilterPage.module.css";

function FilterPage({
  filterHandler,
  categories,
  activeCategory,
  handleClick,
}) {

  return (
    <div className={styles.container}>
      <div className={styles.filter}>
        <div>
          <FaSliders />
          <p>Categories</p>
        </div>
        <ul onClick={filterHandler}>
          {categories.map((cat) => (
            <li
              key={cat}
              className={
                activeCategory === cat.toLowerCase() ? styles.selected : ""
              }
              onClick={(e) => handleClick(e, cat)}
            >
              {cat}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default FilterPage;
