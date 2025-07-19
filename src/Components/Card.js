import React from "react";

const Card = ({ data }) => {
  console.log(data);

  const readMore = (url) => {
    window.open(url);
  };

  return (
    <div className="cardContainer">
      {data.map((curItem, index) => {
        if (!curItem.urlToImage) {
          return null;
        } else {
          return (
            <div className="card">
              <img src={curItem.urlToImage} />
              <div className="content">
                <a className="title" onClick={() => window.open(curItem.url)}>
                  {curItem.title}
                </a>
                <p>{curItem.description}</p>
                <button onClick={() => window.open(curItem.url)}>
                  Read More
                </button>
              </div>
            </div>
          );
        }
      })}
    </div>
  );
};

export default Card;

// import React from "react";

// const Card = ({ data }) => {
//   if (!data || data.length === 0) {
//     return <p style={{ textAlign: "center" }}>No news available.</p>;
//   }

//   return (
//     <div className="cardContainer">
//       {data.map((curItem, index) => {
//         const { urlToImage, url, title, description } = curItem;

//         if (!urlToImage) return null;

//         return (
//           <div className="card" key={index}>
//             <img src={urlToImage} alt={title || "News"} />
//             <div className="content">
//               <a
//                 className="title"
//                 href={url}
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 {title}
//               </a>
//               <p>{description}</p>
//               <button onClick={() => window.open(url, "_blank")}>
//                 Read More
//               </button>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default Card;
