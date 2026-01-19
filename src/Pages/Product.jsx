import p1 from "../assets/ProductImages/1st.jpg"
import p2 from "../assets/ProductImages/2.jpg"
import p3 from "../assets/ProductImages/3.jpg"
import p4 from "../assets/ProductImages/4.jpg"
import p5 from "../assets/ProductImages/5.jpg"
import p6 from "../assets/ProductImages/6.jpg"
import p7 from "../assets/ProductImages/7.jpg"
import p8 from "../assets/ProductImages/8.jpg"
import p9 from "../assets/ProductImages/9.jpg"
import p10 from "../assets/ProductImages/10.jpg"
import p11 from "../assets/ProductImages/11.jpg"
import p12 from "../assets/ProductImages/12.jpg"
import { Link } from "react-router-dom"


import ProductsInfo from '../components/ProductsInfo'

export default function Product() {
  return (
    <>
    <div className='product-container'>
      <ProductsInfo ProductImage={p1} ProductName="CBR mould"/>
      <ProductsInfo ProductImage={p2} ProductName="Aggregate Impact"/>
      <ProductsInfo ProductImage={p3} ProductName="CBR load Frame"/>
      <ProductsInfo ProductImage={p4} ProductName="weights"/>
      <ProductsInfo ProductImage={p6} ProductName="CBR set accessories"/>
      <ProductsInfo ProductImage={p7} ProductName="Slump Cone Test"/>
      <ProductsInfo ProductImage={p8} ProductName="Concrete Test Hammer"/>
      <ProductsInfo ProductImage={p9} ProductName="Cylindrical mould"/>
      <ProductsInfo ProductImage={p10} ProductName="CBR Testing Machine"/>
      <ProductsInfo ProductImage={p11} ProductName="Concrete Testing Equipment (U Box)"/>
      <ProductsInfo ProductImage={p12} ProductName="Digital Rapid Moisture Meter"/>
    </div>
    <div className="manyMore">
      And Many More Products <br /> Which are Yet to be published on site till then Please Contact Using Our mail <br /> Or <br /> 
      <div className="clickHere">
        <Link to = "/contact"> Click Here </Link>
      </div>
      to send your inquiry directly on our mail
    </div>
    </>
  )
}
