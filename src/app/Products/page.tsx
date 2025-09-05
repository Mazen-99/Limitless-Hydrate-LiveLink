'use client'
import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Table from '../components/Table'
import Card from '../components/Card'

const ProductsPage = () => {
  return (
    <div>
      <Navbar />
      <div>

        {/* First Section {Hero} */}
        <div className='lg:w-[900px] lg:h-95 h-60 bg-white mx-auto mt-[53px] lg:mt-[90px] lg:rounded-lg'>
          <div className='grid grid-cols-12'>
            <h1 className='col-span-6 md:text-3xl text-xl w-[275px] font-bold lg:ml-10 ml-1 lg:mt-40 mt-25'>
              Discover Your <br /> Hydration Upgrade
            </h1>
            <img src="./HeroProducts.png" alt="Photo" className='col-span-6 lg:h-82 h-55 mx-auto md:mt-5 mt-1 md:ml-5 lg:ml-[-20px]' />
          </div>
        </div>

        {/* Second Section {Cards} */}
        <div className='lg:w-[900px] mx-auto mt-5 mb-10'>
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:mb-15 gap-5">
            <Card
              Card="bg-white w-[90%] mx-auto lg:w-[440px] h-125 rounded-lg"
              image="./Product1.png"
              imageClassname="h-[350px] mx-auto"
              title="Glow"
              titleClassname="text-2xl font-semibold"
              description={`Electrolyte drink mix for \n Hair, Skin & Nails Health`}
              descriptionClassname="text-md leading-tight text-black my-1 mb-4"
              link="Learn More"
              LinkClassname="bg-black text-lg text-white font-semibold py-2 px-3 rounded-full border-2 border-black hover:bg-white hover:text-black transation-all duration-300"
              LinkNavigate="/TheProduct"
            />

            <Card
              Card="bg-white w-[90%] mx-auto lg:w-[440px] h-125 rounded-lg"
              image="./Product2.png"
              imageClassname="h-[350px] mx-auto"
              title="Original"
              titleClassname="text-2xl font-semibold"
              description={`Essential electrolyte drink mix \n for kids`}
              descriptionClassname="text-md leading-tight text-black my-1 mb-4"
              link="Learn More"
              LinkClassname="bg-black text-lg text-white font-semibold py-2 px-3 rounded-full border-2 border-black hover:bg-white hover:text-black transation-all duration-300"
              LinkNavigate="/TheProduct"
            />

            <Card
              Card="bg-white w-[90%] mx-auto lg:w-[440px] h-125 rounded-lg"
              image="./Product1.png"
              imageClassname="h-[350px] mx-auto"
              title="Glow"
              titleClassname="text-2xl font-semibold"
              description={`Electrolyte drink mix for \n Hair, Skin & Nails Health`}
              descriptionClassname="text-md leading-tight text-black my-1 mb-4"
              link="Learn More"
              LinkClassname="bg-black text-lg text-white font-semibold py-2 px-3 rounded-full border-2 border-black hover:bg-white hover:text-black transation-all duration-300"
              LinkNavigate="/TheProduct"
            />

            <Card
              Card="bg-white w-[90%] mx-auto lg:w-[440px] h-125 rounded-lg"
              image="./Product2.png"
              imageClassname="h-[350px] mx-auto"
              title="Original"
              titleClassname="text-2xl font-semibold"
              description={`Essential electrolyte drink mix \n for kids`}
              descriptionClassname="text-md leading-tight text-black my-1 mb-4"
              link="Learn More"
              LinkClassname="bg-black text-lg text-white font-semibold py-2 px-3 rounded-full border-2 border-black hover:bg-white hover:text-black transation-all duration-300"
              LinkNavigate="/TheProduct"
            />
          </div>

        </div>
      </div>
      <Table />
      <Footer />
    </div>
  )
}

export default ProductsPage
