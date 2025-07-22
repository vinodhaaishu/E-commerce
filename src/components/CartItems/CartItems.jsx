import React, { useContext } from 'react';
import './CartItems.css';
import { ShopContext } from '../../context/ShopContext';
import remove_icon from '../../assests/cart_cross_icon.png';

export const CartItems = () => {
  const {getTotalCartAmount,all_product, cartItems, removeFromCart } = useContext(ShopContext);

  return (
    <div className='cartitems'>
      {/* Header row */}
      <div className="cartitems-header">
        <div>Product</div>
        <div>Title</div>
        <div>Price</div>
        <div>Quantity</div>
        <div>Total</div>
        <div>Remove</div>
      </div>
      <hr />

      {/* Cart items */}
      {all_product.map((item) => {
        if (cartItems[item.id] > 0) {
          return (
            <div key={item.id}>
              <div className="cartitems-item">
                <img src={item.image} alt="product" className="carticon-product-id" />
                <p>{item.name}</p>
                <p>${item.new_price}</p>
                <p>{cartItems[item.id]}</p>
                <p>${item.new_price * cartItems[item.id]}</p>
                <img
                  src={remove_icon}
                  alt="remove"
                  onClick={() => removeFromCart(item.id)}
                  className="cartitems-remove-icon"
                />
              </div>
              <hr />
            </div>
          );
        } else {
          return null;
        }
      })}
      <div className="cartitems-down">
        <div className="cartitems-total">
          <h1>Cart Totals</h1>
          <div>
            <div className="cartitems-total-item">
              <p>SubTotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cartitems-total-item">
              <p>Shipping Fee</p>
              <p>Free</p>
            </div>
            <hr />
            <div className="cartitems-total-item">
              <h3>Total</h3>
              <h3>${getTotalCartAmount()}</h3>

            </div>
          </div>
          <button>Proceed to checkout</button>
        </div>
        <div className="cartitems-promocode">
          <p>If you have promo code,enter it here</p>
          <div className="cartitems-promobox">
            <input type="text" placeholder='promocode'/>
            <button>Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
};
