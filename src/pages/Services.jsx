import React from 'react'
import Card from '../components/Card'
import { toast } from 'react-toastify';

const Services = () => {
  const notify = () => toast("Wow so easy!");

  return (
    <>
      <div className='d-flex justify-content-center gap-5 py-5'>
          <Card 
          imgUrl="https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/80/1253473/1.jpg?0887"
          altImg="Phone Image"
          title="itel P65 128GB ROM+8(4+4) - Cyber Blaze"
          description="₦ 110,300"
        />
        <Card
          imgUrl="https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/45/5281904/1.jpg?4174"
          altImg="Power Station"
          title="HITHIUM 1kWh Power Station - Solar charge + Power for TV/Fan/Wifi"
          description="₦ 270,000"
          crossedPrice="₦ 277,110"
        />
        <Card
          imgUrl="https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/65/0309014/1.jpg?7816"
          altImg="StarLink"
          title="Starlink Mini Kit - High Speed Internet Network - White"
          description="₦ 318,000"
          crossedPrice="₦ 500,000"
        />
        <Card
          imgUrl="https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/65/9049472/1.jpg?8224"
          altImg="ADIDAS"
          title="ADIDAS WideWalk Sneakers"
          description="₦ 29,000"
          crossedPrice="₦ 96,500"
        />
        <Card
          imgUrl="https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/43/6994793/1.jpg?9031"
          altImg="Phone Image"
          title="Oraimo Traveler 12 Byte power bank 20000mAh Large Power Display 12W Charging Portable Fast"
          description="₦ 13,485"
          crossedPrice="₦ 27,000"
        />
      </div>

        <button onClick={notify}>Notify!</button>
    </>
  )
}

export default Services