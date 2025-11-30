import { useEffect, useState } from "react";

import "./App.css";
export default function Search() {
  
  const [data, setData] = useState([]);
    const [searchData,setSearchData]=useState("")
//    const [searchList, setSearchList] = useState([])

          
                   useEffect(() => {
                     fetch('https://fakestoreapi.com/products?limit=10')
                       .then(res => res.json())
                       .then(json => setData(json))
                     // .catch(err => console.log('Error fetching data:', err));
                   }, []);

  const filtered = data.filter((item) =>
    item.title.toLowerCase().includes(searchData.toLowerCase())
  );

  return (
    <div className="main-bg ">
        
      <div className="mobile-container">
        {/* Search Input */}
        <input
          type="text"
          placeholder="Search..."
          value={searchData}
          onChange={(e) => setSearchData(e.target.value)}
          className="search-input"
        />

        {/* Scrollable List */}
        <div className="list-container">
          {filtered.map((item) => (
            <div key={item.id} className="list-item">
              <img src={item.image} alt="" className="item-img" />
              <p className="item-title">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="text">
            <p>Filtering a List  With a Text Input   </p>
        </div>
    </div>
  );
}

