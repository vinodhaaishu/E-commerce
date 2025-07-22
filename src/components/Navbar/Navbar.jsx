import React, { useState, useEffect } from 'react';
import './Navbar.css';
import logo from '../../assests/logo.png';
import cart_icon from '../../assests/cart_icon.png';
import { Link } from 'react-router-dom';

export const Navbar = () => {
  const [menu, setMenu] = useState("shop");
  const [cartItems, setCartItems] = useState(0);

  // Load cart items count from localStorage when component mounts
  useEffect(() => {
    const storedCount = localStorage.getItem("cartItems");
    if (storedCount) {
      setCartItems(Number(storedCount));
    }
  }, []);

  // Handler to add one item to cart
  const handleAddToCart = () => {
    const newCount = cartItems + 1;
    setCartItems(newCount);
    localStorage.setItem("cartItems", newCount);
  };

  return (
    <div className='navbar'>
      <div className="nav-logo">
        <img src={logo} alt="Shopper Logo" />
        <p>SHOPPER</p>
      </div>

      <ul className="nav-menu">
        <li onClick={() => setMenu("shop")}>
          <Link style={{ textDecoration: 'none' }} to='/'>Shop</Link>
          {menu === "shop" && <hr />}
        </li>
        <li onClick={() => setMenu("men")}>
          <Link style={{ textDecoration: 'none' }} to='/men'>Men</Link>
          {menu === "men" && <hr />}
        </li>
        <li onClick={() => setMenu("women")}>
          <Link style={{ textDecoration: 'none' }} to='/women'>Women</Link>
          {menu === "women" && <hr />}
        </li>
        <li onClick={() => setMenu("kids")}>
          <Link style={{ textDecoration: 'none' }} to='/kids'>Kids</Link>
          {menu === "kids" && <hr />}
        </li>
      </ul>

      <div className="nav-login-cart">
        <Link to='/login'>
          <button>Login</button>
        </Link>
        <Link to='/cart' className="nav-cart-link">
          <img src={cart_icon} alt="Cart Icon" />
          {cartItems > 0 && (
            <div className="nav-cart-count">{cartItems}</div>
          )}
        </Link>
      </div>

      {/* Button to test adding items */}
      <button onClick={handleAddToCart} style={{ marginTop: '10px' }}>
        Add Item to Cart
      </button>
    </div>
  );
};
