import React from 'react'
import './Header.css'
import "bootstrap/dist/css/bootstrap.min.css"

const Header = () => {
  return (
    <div className='header'>
      <div className="header-content">
        <h2>order your favourite food here</h2>
        <p>Explore our carefully curated menu and pick your favorite dishes with just a click. From sizzling starters to hearty mains and delightful desserts, every item is made fresh to satisfy your cravings. Browse through categories, check mouth-watering pictures, and customize your order exactly the way you like. Your perfect meal is only a choice away!</p>
        <button type="button" class="btn btn-light" style={{ borderRadius: "50px" }}>view menu</button>
      </div>
    </div>
  )
}

export default Header