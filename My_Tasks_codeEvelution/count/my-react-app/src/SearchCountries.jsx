
import { useState } from "react";

const countries1 = [
    "United States", "Canada", "Mexico", "Brazil",
    "United Kingdom", "Germany", "France", "India",
    "China", "Japan"
  ];

function SearchCountries1() {

    const [searchTerm, setSearchTerm] = useState("")

    const handleSearch= (e) => {
       setSearchTerm( e.target.value)
    }

    const filteredCountries1 = countries1.filter((country) => 
                            country.toLowerCase().includes(searchTerm.toLowerCase())
)



    return (<div>
    
        <input type="text" placeholder="Search" value={searchTerm} onChange={(e) => {handleSearch(e)}}/>
        <ul>
            {filteredCountries1.length === 0 ? (
                <li> No result fount </li>
            ) : (
            filteredCountries1.map((country, index) => {
                return <li key={index}> {country} </li>
            }))}
        </ul>

    </div>)


}

export default SearchCountries1


// if want a button to search =======================================================================



import { useState } from "react";

const countries = [
  "United States", "Canada", "Mexico", "Brazil",
  "United Kingdom", "Germany", "France", "India",
  "China", "Japan"
];

function SearchCountries() {
  const [searchTerm, setSearchTerm] = useState("");   // input text
  const [searchQuery, setSearchQuery] = useState(""); // value to actually search


  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
  }

  const handleClick = () => {
    setSearchQuery(searchTerm); // only search when button is clicked
  };

  const filteredCountries = countries.filter((country) =>
    country.toLowerCase().includes(searchQuery.toLowerCase()) //check from the search query
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search"
        value={searchTerm}
        onChange={(e) => handleSearch(e)}
      />

      <button onClick={handleClick}>Search</button>

      <ul>
        {filteredCountries.length === 0 ? (
          <li>No results found</li>
        ) : (
          filteredCountries.map((country, index) => (
            <li key={index}>{country}</li>
          ))
        )}
      </ul>
    </div>
  );
}

export default SearchCountries;

