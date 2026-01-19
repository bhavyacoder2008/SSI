import React from 'react'

export default function ProductsInfo({ProductImage,ProductName}) {
  return (
    <div className='product'>
        <div className="product-image-container">
            <img src={ProductImage} alt="" />
            <p className="ProductName">{ProductName}</p>
        </div>
    </div>
  )
}
