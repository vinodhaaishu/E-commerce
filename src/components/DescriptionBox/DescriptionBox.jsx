import React from 'react'
import './DescriptionBox.css'
export const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
        <div className="descriptionbox-navigator">
            <div className="descriptionbox-nav-box">Description</div>
            <div className="descriptionbox-nav-box fade">Reviews (122)</div>
        </div>
        <div className="decsriptionbox-description">
            <p>Elevate your wardrobe with this must-have item, designed for modern comfort and effortless style. Whether you're shopping for a special occasion or everyday wear, this product combines quality craftsmanship with on-trend design—making it a perfect addition to your collection.</p>
            <p>
                Experience the perfect blend of style and functionality with this high-quality product. Crafted to meet your everyday needs, it offers exceptional durability, a sleek look, and unbeatable comfort—making it a reliable choice for any occasion.
            </p>
        </div>
    </div>
  )
}
