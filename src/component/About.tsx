import React from 'react'
import img from "../images/Frame 874.png"
import imggirl from "../images/portrait-two-african-females-holding-shopping-bags-while-reacting-something-their-smartphone 1.png"

const About = () => {
  return (
    <>

    <section className="max-w-7xl mx-auto px-4 py-16 flex flex-col md:flex-row items-center gap-10">
  
  <div className="w-full md:w-1/2 flex flex-col gap-6">
    <h1 className="text-5xl font-semibold tracking-tight">Our Story</h1>
    
    <div className="flex flex-col gap-4 text-black text-base leading-relaxed max-w-lg">
      <p>
        Launched in 2015, Exclusive is South Asia’s premier online shopping 
        marketplace with an active presence in Bangladesh. Supported 
        by wide range of tailored marketing, data and service solutions, 
        Exclusive has 10,500 sellers and 300 brands and serves 3 
        millions customers across the region.
      </p>
      <p>
        Exclusive has more than 1 Million products to offer, growing at a 
        very fast. Exclusive offers a diverse assortment in categories 
        ranging from consumer.
      </p>
    </div>
  </div>
  <img src={imggirl} alt="" />

</section>
     <section className="max-w-7xl mx-auto px-4 py-20">
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
    
    <div className="group border border-gray-200 rounded-sm p-8 flex flex-col items-center text-center hover:bg-red-500 hover:text-white transition-all duration-300">
      <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mb-6 group-hover:bg-white/30">
        <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center border-4 border-gray-300 group-hover:bg-white">
          <span className="text-white text-xl group-hover:text-black">🏠</span>
        </div>
      </div>
      <h2 className="text-3xl font-bold mb-2">10.5k</h2>
      <p className="text-sm">Sellers active our site</p>
    </div>

    <div className="bg-red-500 text-white border border-red-500 rounded-sm p-8 flex flex-col items-center text-center shadow-lg">
      <div className="w-16 h-16 bg-white/30 rounded-full flex items-center justify-center mb-6">
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border-4 border-white/20">
          <span className="text-black text-xl">💰</span>
        </div>
      </div>
      <h2 className="text-3xl font-bold mb-2">33k</h2>
      <p className="text-sm">Monthly Product Sale</p>
    </div>

    <div className="group border border-gray-200 rounded-sm p-8 flex flex-col items-center text-center hover:bg-red-500 hover:text-white transition-all duration-300">
      <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mb-6 group-hover:bg-white/30">
        <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center border-4 border-gray-300 group-hover:bg-white">
          <span className="text-white text-xl group-hover:text-black">🛍️</span>
        </div>
      </div>
      <h2 className="text-3xl font-bold mb-2">45.5k</h2>
      <p className="text-sm">Customer active in our site</p>
    </div>

    <div className="group border border-gray-200 rounded-sm p-8 flex flex-col items-center text-center hover:bg-red-500 hover:text-white transition-all duration-300">
      <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mb-6 group-hover:bg-white/30">
        <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center border-4 border-gray-300 group-hover:bg-white">
          <span className="text-white text-xl group-hover:text-black">💰</span>
        </div>
      </div>
      <h2 className="text-3xl font-bold mb-2">25k</h2>
      <p className="text-sm">Annual gross sale in our site</p>
    </div>

  </div>
</section>


<section className="max-w-7xl mx-auto px-4 py-20">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    
    <div className="flex flex-col">
      <div className="w-full h-[430px] rounded-sm flex items-end justify-center overflow-hidden">
         <img src={img} alt="" />
      </div>
      <div className="mt-6">
        <h3 className="text-3xl font-medium tracking-wide">Tom Cruise</h3>
        <p className="text-gray-600 text-sm mt-2">Founder & Chairman</p>
        <div className="flex gap-4 mt-4 text-xl">
          <span className="cursor-pointer hover:text-gray-500 transition">𝕏</span>
          <span className="cursor-pointer hover:text-gray-500 transition">📸</span>
          <span className="cursor-pointer hover:text-gray-500 transition">in</span>
        </div>
      </div>
    </div>

    <div className="flex flex-col">
      <div className="w-full h-[430px] rounded-sm flex items-end justify-center overflow-hidden">
         <img src={img} alt="" />
      </div>
      <div className="mt-6">
        <h3 className="text-3xl font-medium tracking-wide">Emma Watson</h3>
        <p className="text-gray-600 text-sm mt-2">Managing Director</p>
        <div className="flex gap-4 mt-4 text-xl">
          <span className="cursor-pointer hover:text-gray-500 transition">𝕏</span>
          <span className="cursor-pointer hover:text-gray-500 transition">📸</span>
          <span className="cursor-pointer hover:text-gray-500 transition">in</span>
        </div>
      </div>
    </div>

    <div className="flex flex-col">
      <div className="w-full h-[430px] rounded-sm flex items-end justify-center overflow-hidden">
         <img src={img} alt="" />
      </div>
      <div className="mt-6">
        <h3 className="text-3xl font-medium tracking-wide">Will Smith</h3>
        <p className="text-gray-600 text-sm mt-2">Product Designer</p>
        <div className="flex gap-4 mt-4 text-xl">
          <span className="cursor-pointer hover:text-gray-500 transition">𝕏</span>
          <span className="cursor-pointer hover:text-gray-500 transition">📸</span>
          <span className="cursor-pointer hover:text-gray-500 transition">in</span>
        </div>
      </div>
    </div>

  </div>

  <div className="flex justify-center gap-3 mt-10">
    <div className="w-3 h-3 rounded-full bg-gray-300"></div>
    <div className="w-3 h-3 rounded-full bg-gray-300"></div>
    <div className="w-3 h-3 rounded-full bg-red-500 border-2 border-gray-400"></div>
    <div className="w-3 h-3 rounded-full bg-gray-300"></div>
    <div className="w-3 h-3 rounded-full bg-gray-300"></div>
  </div>
</section>


<section className="py-20 bg-white">
  <div className="max-w-6xl mx-auto px-4">
    <div className="flex flex-col md:flex-row justify-center items-center gap-20">
      
      <div className="flex flex-col items-center text-center">
        <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center mb-6">
          <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center border-4 border-gray-300">
            <span className="text-white text-2xl">🚚</span>
          </div>
        </div>
        <h3 className="font-bold text-lg mb-2">FREE AND FAST DELIVERY</h3>
        <p className="text-sm text-gray-600">Free delivery for all orders over $140</p>
      </div>

      <div className="flex flex-col items-center text-center">
        <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center mb-6">
          <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center border-4 border-gray-300">
            <span className="text-white text-2xl">🎧</span>
          </div>
        </div>
        <h3 className="font-bold text-lg mb-2">24/7 CUSTOMER SERVICE</h3>
        <p className="text-sm text-gray-600">Friendly 24/7 customer support</p>
      </div>

      <div className="flex flex-col items-center text-center">
        <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center mb-6">
          <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center border-4 border-gray-300">
            <span className="text-white text-2xl">🛡️</span>
          </div>
        </div>
        <h3 className="font-bold text-lg mb-2">MONEY BACK GUARANTEE</h3>
        <p className="text-sm text-gray-600">We return money within 30 days</p>
      </div>

    </div>
  </div>
</section>
    </>
  )
}

export default About
