import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import Banner from './Components/Banner'
import Heading from './Components/Heading'
import Card from './Components/Card'
import home from "../src/assets/home.png"
import car from "../src/assets/car.png"
import light from "../src/assets/light.png"
import Man from './Components/Man'
import unbiased from "../src/assets/unbiased.png"
import price from "../src/assets/price.png"
import able from "../src/assets/able.png"
import advocate from "../src/assets/advocate.png"
import like from "../src/assets/like.png"
import Family from './Components/Family'
import ReviewCard from './Components/ReviewCard'
import man1 from "../src/assets/man1.jpg"
import man2 from "../src/assets/man2.jpg"
import man3 from "../src/assets/man3.jpg"
import Ready from './Components/Ready'
import FooterCol from './Components/FooterCol'
import Footer from './Components/Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      <Banner/>
      <Heading
      heder="OUR SERVICES"
      heading="Insurance made simple for you"
      para ="We work with several leading insurance companies to secure insurance coverages tailored to meet your needs."
      />
      <div className='container  lg:flex justify-between'>
        <Card
        ImgSrc={home}
        CardHead="Home insurance"
        CardPara="Home insurance is a type of insurance policy that provides cover for your home."
        learnMore="learnMore"
        />
        <Card
        ImgSrc={light}
        CardHead="Life Insurance"
        CardPara="Helping you bridge gaps in your health care coverage during times of transition"
        learnMore="learnMore"
        />
        <Card
        ImgSrc={car}
        CardHead="Car insurance"
        CardPara="Car insurance is a type of insurance policy that provides cover for your car."
        learnMore="learnMore"
        />
      </div>
      <Man/>
      <Heading
      heder=" Your benefits"
      heading="We’re Your Right Insurance Advocate"
      para ="We work with several leading insurance companies to secure insurance coverages tailored to meet your needs."
      />
      <div className='flex gap-8 flex-wrap justify-between container'>
        <Card
        ImgSrc={unbiased}
        CardHead="We’re unbiased"
        CardPara="Our online tools help you decide what
product is best for you. We’re here to insurance plan you choose."
        />
        <Card
        ImgSrc={price}
        CardHead="We have the best prices"
        CardPara="Our insurance plans offers are priced the same everywhere else. We just make them easier for you to find."
        />
        <Card
         ImgSrc={advocate}
        CardHead="We’re your insurance advocate"
        CardPara="We will deal with the insurance
companies for you, even after you’ve bought your plan."
        />
        <Card
         ImgSrc={able}
        CardHead="We’re availabe 24/7"
        CardPara="We have your back 24/7 between our
online chat function, email and
telephone support."
        />
        <Card
         ImgSrc={like}
        CardHead="We make insurance simple"
        CardPara="We’re commited to making applying for
insurance as simple as can 
be for our customers."
        />
      </div>
      <Heading
      heder="our tips for you"
      heading="Reinventing Your Protection"
      para="We share common trends, strategies ideas, opinion, short & log
stories from the team behind company"
      />
      <Family/>
    <Heading
    heder="testimonial"
    heading="What Our Customer Have To Says"
    para="We share common trends, strategies ideas, Opinion, short & log
stories from the team behind company"
    />
    <div className='container lg:flex justify-between'>
      <ReviewCard
      ImgSrc={man1}
      name="Viola Manisa"
      para="I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality."
      />
      <ReviewCard
      ImgSrc={man2}
      name="Viola Manisa"
      para="I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality."
      />
      <ReviewCard
      ImgSrc={man3}
      name="Viola Manisa"
      para="I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality."
      />
    </div>
    <Ready/>
    <Footer/>
    </>
  )
}

export default App
