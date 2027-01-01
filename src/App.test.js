import React from 'react';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import SearchBar from './components/SearchBar/SearchBar';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

it('renders without crashing', () => {
  const div = document.createElement('div');
  const root = createRoot(div);
  act(() => root.render(<App />));
  act(() => root.unmount());
});

it('searches with the entered term, location, and selected sort order', () => {
  const searchYelp = jest.fn();
  const div = document.createElement('div');
  const root = createRoot(div);
  act(() => root.render(<SearchBar searchYelp={searchYelp} />));

  const [termInput, locationInput] = div.querySelectorAll('input');
  const setInputValue = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    'value'
  ).set;
  act(() => {
    setInputValue.call(termInput, 'pizza');
    termInput.dispatchEvent(new Event('input', { bubbles: true }));
    setInputValue.call(locationInput, 'New York');
    locationInput.dispatchEvent(new Event('input', { bubbles: true }));
    div.querySelector('li:nth-child(2)').click();
  });
  act(() => div.querySelector('.SearchBar-submit a').click());

  expect(searchYelp).toHaveBeenCalledWith('pizza', 'New York', 'rating');
  act(() => root.unmount());
});
