import React from 'react'
import SearchIcon from '@mui/icons-material/Search';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import './Header.css'

function Header() {
  return (
    <div className="header">
      
      <img className="header__logo" src="/images/amazon_logo.png" alt='amazon'/>

      <div className="header__search">
        <div className="header__search-container">
          <input className="header__search-input" type="text"/>
          <SearchIcon className="header__search-icon"/>
        </div>
      </div>

      <div className="header__nav">
        <div className="header__option">
          <span className="header__option-line header__option-line--one"> Hello, sign in</span>
          <span className="header__option-line header__option-line--two"> Account & Lists</span>
        </div>

        <div className="header__option">
          <span className="header__option-line header__option-line--one"> Returns</span>
          <span className="header__option-line header__option-line--two"> & Orders</span>
        </div>

        <div className="header__option header__option--basket">
          <span className="header__basket-count">0</span>
          <ShoppingBasketIcon className="header__basket-icon"/>
          <span className="header__option-line header__option-line--two header__option-line--basket"> Cart</span>
        </div>

      </div>
    </div>
  );
}

export default Header