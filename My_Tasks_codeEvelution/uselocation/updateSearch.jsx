//==================update the query params ========================================
import { useSearchParams } from "react-router-dom";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const updateCategory = (category) => {
    searchParams.set("category", category);   // add/update
    setSearchParams(searchParams);
  };

  return (
    <button onClick={() => updateCategory("shoes")}>
      Filter Shoes
    </button>
  );
};

export default Products     ///products?category=shoes



//=================update multiple query params at once==============================

searchParams.set("category", "shoes");
searchParams.set("price", "1000-2000");
searchParams.set("sort", "price_low");
setSearchParams(searchParams);              ///products?category=shoes&price=1000-2000&sort=price_low



// ============================delete query params ===================================
searchParams.delete("category");
setSearchParams(searchParams);


// ======================remove all search params ====================================
setSearchParams({});


//==========================how to read the search params ============================
const [searchParams] = useSearchParams();

const category = searchParams.get("category"); 
const sort = searchParams.get("sort"); 
const price = searchParams.get("price");



//=======================================real life examplee===========================

import { useSearchParams } from "react-router-dom";

export const Products1 = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const updateFilter = (key, value) => {
    if (value === "" || value === null) {
      searchParams.delete(key);
    } else {
      searchParams.set(key, value);
    }
    setSearchParams(searchParams);
  };

  return (
    <>
      <button onClick={() => updateFilter("category", "shoes")}>
        Shoes
      </button>
      
      <button onClick={() => updateFilter("category", "tshirts")}>
        T-Shirts
      </button>

      <button onClick={() => updateFilter("price", "0-500")}>
        0-500
      </button>

      <button onClick={() => updateFilter("sort", "price_low")}>
        Sort: Low to High
      </button>

      <button onClick={() => setSearchParams({})}>
        Clear All
      </button>
    </>
  );
};



//=================================fetch using query =================================const category = searchParams.get("category");
const price1 = searchParams.get("price");
const sort1 = searchParams.get("sort");

useEffect(() => {
  fetch(`/api/products?category=${category || ""}&price=${price1 || ""}&sort=${sort1 || ""}`)
    .then(res => res.json())
    .then(data => setProducts(data));
}, [category, price1, sort1]);

