import React, { useState, useEffect } from "react";
import Card from "./Card";

const Newsapp = () => {
  const [search, setSearch] = useState("india");
  const [newsData, setNewsData] = useState(null);
  const API_KEY = "46e35c8d462844c1931b4ded58ad6f51";

  const getData = async () => {
    const response = await fetch(
      `https://newsapi.org/v2/everything?q=${search}&apiKey=${API_KEY}`
    );
    const jsonData = await response.json();
    console.log(jsonData.articles);
    setNewsData(jsonData.articles);
  };

  useEffect(() => {
    getData();
  }, []);

  const handleInput = (e) => {
    console.log(e.target.value);
    setSearch(e.target.value);
  };

  const userInput = (event) => {
    setSearch(event.target.value);
  };

  return (
    <div>
      <nav>
        <div>
          <h1>Trendy News</h1>
        </div>

        <ul>
          <a>All News</a>
          <a>Trending</a>
        </ul>

        <div className="searchBar">
          <input
            type="text"
            placeholder="Search News"
            value={search}
            onChange={handleInput}
          />
          <button onClick={getData}>Search</button>
        </div>
      </nav>

      <div>
        <p className="head">Stay Updated with TrendyNews</p>
      </div>

      <div className="categoryBtn">
        <button onClick={userInput} value="sports">
          Sports
        </button>
        <button onClick={userInput} value="politics">
          Politics
        </button>
        <button onClick={userInput} value="entertainment">
          Entertainment
        </button>
        <button onClick={userInput} value="health">
          Health
        </button>
        <button onClick={userInput} value="fitness">
          Fitness
        </button>
      </div>

      <div>{newsData ? <Card data={newsData} /> : null}</div>
    </div>
  );
};

export default Newsapp;

// import React, { useState, useEffect } from "react";
// import Card from "./Card";

// const Newsapp = () => {
//   const [search, setSearch] = useState("india");
//   const [newsData, setNewsData] = useState(null);
//   const API_KEY = "46e35c8d462844c1931b4ded58ad6f51";

//   const getData = async (query = search) => {
//     try {
//       const response = await fetch(
//         `https://newsapi.org/v2/everything?q=${query}&sortBy=publishedAt&language=en&apiKey=${API_KEY}`
//       );

//       const jsonData = await response.json();
//       console.log("API Response:", jsonData);

//       if (jsonData.status === "ok") {
//         if (jsonData.articles.length === 0) {
//           alert("No news found for this topic.");
//         }
//         setNewsData(jsonData.articles);
//       } else {
//         alert("Error fetching news: " + jsonData.message);
//       }
//     } catch (error) {
//       console.error("Fetch error:", error);
//       alert("Something went wrong while fetching news.");
//     }
//   };

//   useEffect(() => {
//     getData(); // Fetch default news on load
//   }, []);

//   const handleSearchChange = (e) => {
//     setSearch(e.target.value);
//   };

//   const handleSearchClick = () => {
//     if (search.trim()) {
//       getData(search);
//     }
//   };

//   const handleCategoryClick = (e) => {
//     const category = e.target.value;
//     setSearch(category);
//     getData(category);
//   };

//   return (
//     <div>
//       <nav>
//         <div>
//           <h1>Trendy News</h1>
//         </div>

//         <ul>
//           <a href="#">All News</a>
//           <a href="#">Trending</a>
//         </ul>

//         <div className="searchBar">
//           <input
//             type="text"
//             placeholder="Search News"
//             value={search}
//             onChange={handleSearchChange}
//           />
//           <button onClick={handleSearchClick}>Search</button>
//         </div>
//       </nav>

//       <div>
//         <p className="head">Stay Updated with TrendyNews</p>
//       </div>

//       <div className="categoryBtn">
//         <button onClick={handleCategoryClick} value="sports">
//           Sports
//         </button>
//         <button onClick={handleCategoryClick} value="politics">
//           Politics
//         </button>
//         <button onClick={handleCategoryClick} value="entertainment">
//           Entertainment
//         </button>
//         <button onClick={handleCategoryClick} value="health">
//           Health
//         </button>
//         <button onClick={handleCategoryClick} value="fitness">
//           Fitness
//         </button>
//       </div>

//       <div>
//         {newsData ? (
//           <Card data={newsData} />
//         ) : (
//           <p style={{ textAlign: "center" }}>Loading news...</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Newsapp;
