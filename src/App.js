import React, { useState } from 'react';
import './App.css';
import BusinessList from './components/BusinessList/BusinessList';
import SearchBar from './components/SearchBar/SearchBar';
import Yelp from './util/Yelp';

function App() {
  const [businesses, setBusinesses] = useState([]);

  function searchYelp(term, location, sortBy) {
    Yelp.search(term, location, sortBy).then(setBusinesses);
  }

  return (
    <div className="App">
      <h1>Ravenous</h1>
      <SearchBar searchYelp={searchYelp} />
      <BusinessList businesses={businesses} />
    </div>
  );
}

export default App;
