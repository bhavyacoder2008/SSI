import React from 'react'
import Navbar from '../components/Navbar'
import Slider from '../components/Slider'

export default function Home() {
  return (
    <>
      <Slider />
      <div className="welcome-message">
        <h2 className="welcome">Welcome To</h2>
        <h1>Shine Scientific International Pvt. Ltd.</h1>
        <p>Shine Scientific International Private Limited is a reputed and trusted name in the domain of engineering innovation and technological advancement, consistently delivering reliable and high-quality solutions to meet the evolving needs of modern industries. The company is actively engaged as a leading Exporter and Supplier of Industrial Equipment and Devices, serving a diverse clientele across domestic and international markets. With a strong focus on precision, performance, and compliance with global standards, Shine Scientific International Private Limited offers an extensive and well-curated range of products, primarily encompassing Laboratory and Scientific Equipment designed for accuracy, durability, and efficiency. Driven by a commitment to excellence, innovation, and customer satisfaction, the company continues to strengthen its position by providing technologically advanced products that support research, analysis, and industrial applications across multiple sectors.</p>
      </div>

    </>
  )
}
