import React, { useState } from 'react';
import './SearchBar.css';

const sortByOptions = {
    'Best Match': 'best_match',
    'Highest Rated': 'rating',
    'Most Reviwed': 'review_count'
}

function SearchBar({ searchYelp }) {
    const [term, setTerm] = useState('');
    const [location, setLocation] = useState('');
    const [sortBy, setSortBy] = useState('best_match');

    function renderSortByOptions() {
        return Object.keys(sortByOptions).map(sortByOption => {
            const sortByOptionValue = sortByOptions[sortByOption];
            return (
                <li onClick={() => setSortBy(sortByOptionValue)}
                    className={sortBy === sortByOptionValue ? 'active' : ''}
                    key={sortByOptionValue}>{sortByOption}
                </li>
            );
        });
    }

    function handleSearch(e) {
        e.preventDefault();
        searchYelp(term, location, sortBy);
    }

    return (
        <div className="SearchBar">
            <div className="SearchBar-sort-options">
                <ul>
                {renderSortByOptions()}
                </ul>
            </div>
            <div className="SearchBar-fields">
                <input onChange={e => setTerm(e.target.value)} placeholder="Search Businesses" />
                <input onChange={e => setLocation(e.target.value)} placeholder="Where?" />
            </div>
            <div className="SearchBar-submit">
                <a onClick={handleSearch}>Let's Go</a>
            </div>
        </div>
    );
}

export default SearchBar;