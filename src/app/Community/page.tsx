'use client'
import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Card from '../components/Card'

const Community = () => {

  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch('http://localhost:1337/api/products?populate=*')
      .then(res => res.json())
      .then(data => {
        setProducts(data.data)
      })
  }, [])

  const product5: any = products[6]
  const product6: any = products[7]
  const product7: any = products[8]
  const product8: any = products[9]
  const product9: any = products[10]
  const product10: any = products[11]
  const product11: any = products[12]
  const product12: any = products[13]


  return (
    <div>
      <Navbar />
      <div className='pt-[70px] lg:pt-[90px]'>

        <div className='w-full lg:w-[900px] lg:mx-auto lg:rounded-lg mb-2'>
          <div className='grid grid-cols-2 lg:grid-cols-4'>
            <Card
              Card='bg-[#DF5984] lg:w-[225px] w-full h-50 flex justify-center items-center text-center lg:rounded-tl-lg'
              title='Hydrate for Radiance'
              titleClassname='text-lg font-bold text-white'
            />
            <Card
              Card='lg:w-[225px] w-full h-50'
              image='./Hero2.jpg'
              imageClassname='w-full h-full object-cover object-[center_48%]'
            />
            <Card
              Card='bg-[#77AA4F] lg:w-[225px] w-full h-50 flex justify-center items-center text-center'
              title={'Fuel Their Play,' + '\n' + 'Keep Them' + '\n' + 'Hydrated'}
              titleClassname='text-lg font-bold text-white'
            />
            <Card
              Card='lg:w-[225px] w-full h-50 roun'
              image='./Hero3.jpg'
              imageClassname='w-full h-full object-cover object-[center_48%] lg:rounded-tr-lg'
            />
          </div>
          <div className='grid grid-cols-2 lg:grid-cols-4 w-full'>
            <Card
              Card='lg:w-[225px] w-full h-50'
              image='./Hero4.jpg'
              imageClassname='w-full h-full object-cover object-[center_48%] lg:rounded-bl-lg'
            />
            <Card
              Card='bg-[#306FC7] lg:w-[225px] w-full h-50 flex justify-center items-center text-center'
              title={'Stay Balanced,' + '\n' + ' Stay Limitless'}
              titleClassname='text-lg font-bold text-white'
            />
            <Card
              Card='lg:w-[225px] w-full h-50'
              image='./Hero5.jpg'
              imageClassname='w-full h-full object-cover object-[center_48%]'
            />
            <Card
              Card='bg-[#F4C448] lg:w-[225px] w-full h-50 flex justify-center items-center text-center lg:rounded-br-lg'
              title={'Boost, ' + '\n' + 'Hydrate,' + '\n' + 'Perform'}
              titleClassname='text-lg font-bold text-white'
            />
          </div>

        </div>

        <div className='w-full lg:w-[915px] mx-auto mb-25'>
          <div className='py-10'>
            <h1 className='text-3xl font-bold text-center text-[#0D1B2A] pb-5 '>Your Weekly Hydration Guide</h1>
            <p className='text-md text-center text-[#0D1B2A]'>Tailored hydration tips for your lifestyle.</p>
          </div>

          <div className='grid grid-cols-2 lg:grid-cols-4 lg:gap-4 gap-2 mx-3 lg:mx-0'>

            <Card
              Card='bg-white pb-5 rounded-lg w-full h-120 lg:h-auto'
              image='./HeroReadPage.jpg'
              imageClassname='w-full h-50 object-cover object-[center_10%] rounded-tl-lg rounded-tr-lg'
              title={`Start Your Day \n Right`}
              titleClassname='lg:text-xl md:text-3xl text-xl font-bold text-left pt-5 pl-3'
              description={`Kickstart your metabolism and \n energy levels with the first sip of the day.`}
              descriptionClassname='lg:text-sm md:text-2xl text-sm text-left pt-2 pl-3 lg:mb-4 md:mb-7 mb-17'
              link='Read Tip'
              LinkNavigate='/ReadPage'
              LinkClassname='lg:mr-25 bg-black lg:text-lg md:text-2xl text-xl text-white lg:px-3 md:px-6 px-4 py-2 rounded-full border-2 border-black font-semibold hover:bg-white hover:text-black transation-all duration-200'
            />

            <Card
              Card='bg-white pb-5 rounded-lg w-full h-120 lg:h-auto'
              image='./Image1.jpg'
              imageClassname='w-full h-50 object-cover object-[center_10%] rounded-tl-lg rounded-tr-lg'
              title={`Why You Still Need \n Electrolytes`}
              titleClassname='lg:text-xl md:text-3xl text-xl font-bold text-left pt-5 pl-3'
              description={`Cold weather can dehydrate you \n —stay ahead with smart \n hydration.`}
              descriptionClassname='lg:text-sm md:text-2xl text-sm text-left pt-2 pl-3 lg:mb-4 md:mb-7 mb-10'
              link='Read Tip'
              LinkNavigate='/ReadPage'
              LinkClassname='lg:mr-25 bg-black lg:text-lg md:text-2xl text-xl text-white lg:px-3 md:px-6 px-4 py-2 rounded-full border-2 border-black font-semibold hover:bg-white hover:text-black transation-all duration-200'
            />

            <Card
              Card='bg-white pb-5 rounded-lg w-full h-120 lg:h-auto'
              image='./Image2.jpg'
              imageClassname='w-full h-50 object-cover object-[center_10%] rounded-tl-lg rounded-tr-lg'
              title={`Stay Energized as \n Temperatures Drop`}
              titleClassname='lg:text-xl md:text-3xl text-xl font-bold text-left pt-5 pl-3'
              description={`Hydration plays a key role in \n seasonal immunity and energy \n levels.`}
              descriptionClassname='lg:text-sm md:text-2xl text-sm text-left pt-2 pl-3 lg:mb-4 md:mb-7 mb-5'
              link='Read Tip'
              LinkNavigate='/ReadPage'
              LinkClassname='lg:mr-25 bg-black lg:text-lg md:text-2xl text-xl text-white lg:px-3 md:px-6 px-4 py-2 rounded-full border-2 border-black font-semibold hover:bg-white hover:text-black transation-all duration-200'
            />

            <Card
              Card='bg-white pb-5 rounded-lg w-full h-120 lg:h-auto'
              image='./Image3.jpg'
              imageClassname='w-full h-50 object-cover object-[center_100%] rounded-tl-lg rounded-tr-lg'
              title={`How It Affects \n Your Performance`}
              titleClassname='lg:text-xl md:text-3xl text-xl font-bold text-left pt-5 pl-3'
              description={`The key to endurance, muscle \n recovery, and peak \n performance.`}
              descriptionClassname='lg:text-sm md:text-2xl text-sm text-left pt-2 pl-3 lg:mb-4 md:mb-7 mb-10'
              link='Read Tip'
              LinkNavigate='/ReadPage'
              LinkClassname='lg:mr-25 bg-black lg:text-lg md:text-2xl text-xl text-white lg:px-3 md:px-6 px-4 py-2 rounded-full border-2 border-black font-semibold hover:bg-white hover:text-black transation-all duration-200'
            />

          </div>
        </div>

        <div className='w-full lg:w-[900px] mx-auto mb-25'>
          <h1 className='text-3xl font-bold text-center text-[#0D1B2A] pb-5 '>Hydration Through the Seasons</h1>
          <p className='text-md text-center text-[#0D1B2A] pb-10'>Optimize hydration based on the season.</p>
          <div className='w-full lg:w-[900px] h-max'>
            <div className='flex'>
              <div className='w-[450px] h-[450px] bg-white flex flex-col justify-center items-center text-center rounded-tl-lg'>
                <h1 className='lg:text-3xl md:text-4xl text-3xl font-bold'>Summer Hydration</h1>
                <p className='lg:text-[16px] md:text-[19px] text-[16px] font-bold pb-4'>Extra Electrolytes for Heat & Sweat</p>
                <p className='lg:text-sm md:text-lg text-sm'>Hot weather increases sweat loss, leading <br /> to faster dehydration. Replenishing <br /> electrolytes helps maintain energy, <br /> prevent muscle cramps, and keep you <br /> cool. Stay ahead of the heat with proper <br /> hydration and balanced minerals.</p>
              </div>
              <div className='w-[450px] h-[450px]'>
                <img src="./Image4.jpg" alt="Image4" className='w-full h-full object-cover object-[center_48%] rounded-tr-lg' />
              </div>
            </div>

            <div className='flex'>
              <div className='w-[450px] h-[450px]'>
                <img src="./Image5.jpg" alt="Image5" className='w-full h-full object-cover object-[center_48%]' />
              </div>
              <div className='w-[450px] h-[450px] bg-white flex flex-col justify-center items-center text-center'>
                <h1 className='lg:text-3xl md:text-4xl text-3xl font-bold'>Winter Hydration</h1>
                <p className='lg:text-[16px] md:text-[19px] text-[16px] font-bold pb-4'>Hydrate Even When You Don’t Feel Thirsty</p>
                <p className='lg:text-sm md:text-lg text-sm'>Cold temperatures can reduce thirst <br /> signals, making dehydration more <br /> common than you think. Drinking enough <br /> fluids supports circulation, skin health, <br /> and immune function during colder  <br /> months. Keep sipping, even when it's <br /> chilly! </p>
              </div>
            </div>

            <div className='flex'>
              <div className='w-[450px] h-[450px] bg-white flex flex-col justify-center items-center text-center rounded-bl-lg'>
                <h1 className='lg:text-3xl md:text-4xl text-3xl font-bold'>Spring/Fall Hydration</h1>
                <p className='lg:text-[16px] md:text-[19px] text-[16px] font-bold pb-4'>Balancing Hydration with Changing Climates</p>
                <p className='lg:text-sm md:text-lg text-sm'>As temperatures fluctuate, your body's <br /> hydration needs shift. Seasonal <br /> transitions can affect energy levels, <br /> digestion, and overall wellness. Stay <br /> hydrated with electrolyte-rich drinks to <br /> keep your body in sync with the changing <br /> weather.</p>
              </div>
              <div className='w-[450px] h-[450px]'>
                <img src="Image6.jpg" alt="Image6" className='w-full h-full object-cover object-[center_48%] rounded-br-lg' />
              </div>
            </div>

          </div>
        </div>

        <div className='w-full lg:w-[900px] mx-auto mb-25'>
          <div className='pb-10'>
            <h1 className='text-[#0D1B2A] text-3xl font-bold text-center pb-5'>Hydration Science &Wellness Insights</h1>
            <p className='text-[#0D1B2A] text-md text-center'>Expert-backed knowledge to help you stay <br /> optimally hydrated</p>
          </div>
          <div className='grid grid-cols-2 lg:grid-cols-4 lg:gap-5 gap-2 mb-5 mx-5 lg:mx-0'>

            <Card
              Card='bg-white rounded-lg pb-5 w-100 lg:h-98 h-105'
              image='./Image7.jpg'
              imageClassname='w-full h-50 object-cover rounded-tl-lg rounded-tr-lg'
              title={`5 Reasons Why \n Electrolytes Matter \n More Than You Think`}
              titleClassname='lg:text-xl md:text-3xl text-xl font-bold text-left pt-5 pl-3 lg:mb-4 md:mb-9 mb-3'
              link='Read article'
              LinkNavigate='/ReadPage'
              LinkClassname='lg:mr-18 bg-black lg:text-lg md:text-2xl text-xl text-white lg:px-3 md:px-6 px-4 py-2 rounded-full border-2 border-black font-semibold hover:bg-white hover:text-black transation-all duration-200'
            />

            <Card
              Card='bg-white rounded-lg pb-5 w-100 lg:h-98 h-105'
              image='./Image6.jpg'
              imageClassname='w-full h-50 object-cover rounded-tl-lg rounded-tr-lg'
              title={`The science behind \n hydration`}
              titleClassname='lg:text-xl md:text-3xl text-xl font-bold text-left pt-5 pl-3 lg:mb-17 md:mb-18 mb-17'
              link='Read article'
              LinkNavigate='/ReadPage'
              LinkClassname='lg:mr-18 bg-black lg:text-lg md:text-2xl text-xl text-white lg:px-3 md:px-6 px-4 py-2 rounded-full border-2 border-black font-semibold hover:bg-white hover:text-black transation-all duration-200'
            />

            <Card
              Card='bg-white rounded-lg pb-5 w-100 lg:h-98 h-105'
              image='./Image8.jpg'
              imageClassname='w-full h-50 object-cover rounded-tl-lg rounded-tr-lg'
              title={`Debunking common \n hydration myths`}
              titleClassname='lg:text-xl md:text-3xl text-xl font-bold text-left pt-5 pl-3 lg:mb-17 md:mb-18 mb-17'
              link='Read article'
              LinkNavigate='/ReadPage'
              LinkClassname='lg:mr-18 bg-black lg:text-lg md:text-2xl text-xl text-white lg:px-3 md:px-6 px-4 py-2 rounded-full border-2 border-black font-semibold hover:bg-white hover:text-black transation-all duration-200'
            />

            <Card
              Card='bg-white rounded-lg pb-5 w-100 lg:h-98 h-105'
              image='./Image9.jpg'
              imageClassname='w-full h-50 object-cover rounded-tl-lg rounded-tr-lg'
              title={`Hydration’s role in \n performance`}
              titleClassname='lg:text-xl md:text-3xl text-xl font-bold text-left pt-5 pl-3 lg:mb-17 md:mb-18 mb-17'
              link='Read article'
              LinkNavigate='/ReadPage'
              LinkClassname='lg:mr-18 bg-black lg:text-lg md:text-2xl text-xl text-white lg:px-3 md:px-6 px-4 py-2 rounded-full border-2 border-black font-semibold hover:bg-white hover:text-black transation-all duration-200'
            />

            <Card
              Card='bg-white rounded-lg pb-5 w-100 lg:h-98 h-105'
              image='./Image11.jpg'
              imageClassname='w-full h-50 object-cover rounded-tl-lg rounded-tr-lg'
              title={`Why electrolytes \n matter`}
              titleClassname='lg:text-xl md:text-3xl text-xl font-bold text-left pt-5 pl-3 lg:mb-17 md:mb-18 mb-23'
              link='Read article'
              LinkNavigate='/ReadPage'
              LinkClassname='lg:mr-18 bg-black lg:text-lg md:text-2xl text-xl text-white lg:px-3 md:px-6 px-4 py-2 rounded-full border-2 border-black font-semibold hover:bg-white hover:text-black transation-all duration-200'
            />

            <Card
              Card='bg-white rounded-lg pb-5 w-100 lg:h-98 h-105'
              image='./Image10.jpg'
              imageClassname='w-full h-50 object-cover rounded-tl-lg rounded-tr-lg'
              title={`Hydration and \n immune health`}
              titleClassname='lg:text-xl md:text-3xl text-xl font-bold text-left pt-5 pl-3 lg:mb-17 md:mb-18 mb-23'
              link='Read article'
              LinkNavigate='/ReadPage'
              LinkClassname='lg:mr-18 bg-black lg:text-lg md:text-2xl text-xl text-white lg:px-3 md:px-6 px-4 py-2 rounded-full border-2 border-black font-semibold hover:bg-white hover:text-black transation-all duration-200'
            />

            <Card
              Card='bg-white rounded-lg pb-5 w-100 lg:h-98 h-105'
              image='./Image12.png'
              imageClassname='w-full h-50 object-cover rounded-tl-lg rounded-tr-lg'
              title={`Hydration for skin \n and beauty`}
              titleClassname='lg:text-xl md:text-3xl text-xl font-bold text-left pt-5 pl-3 lg:mb-17 md:mb-18 mb-17'
              link='Read article'
              LinkNavigate='/ReadPage'
              LinkClassname='lg:mr-18 bg-black lg:text-lg md:text-2xl text-xl text-white lg:px-3 md:px-6 px-4 py-2 rounded-full border-2 border-black font-semibold hover:bg-white hover:text-black transation-all duration-200'
            />

            <Card
              Card='bg-white rounded-lg pb-5 w-100 lg:h-98 h-105'
              image='./HeroReadPage.jpg'
              imageClassname='w-full h-50 object-cover rounded-tl-lg rounded-tr-lg'
              title={`How much water \n you really need`}
              titleClassname='lg:text-xl md:text-3xl text-xl font-bold text-left pt-5 pl-3 lg:mb-17 md:mb-18 mb-17'
              link='Read article'
              LinkNavigate='/ReadPage'
              LinkClassname='lg:mr-18 bg-black lg:text-lg md:text-2xl text-xl text-white lg:px-3 md:px-6 px-4 py-2 rounded-full border-2 border-black font-semibold hover:bg-white hover:text-black transation-all duration-200'
            />

          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
export default Community