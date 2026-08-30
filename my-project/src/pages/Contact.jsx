import React from 'react'
import Hero from '@/components/ui/hero'
import FAQ from '@/components/home/FAQ'
import Form from '@/components/home/form'

function Contact() {
  return (
    <div>
          <Hero img={"/contacthero.jpg"} opacity={"bg-black/50"}>
            <h1 className="font-extrabold text-5xl text-center ">CONTACT US</h1>
          </Hero>
          <Form/>
          <FAQ/>
          
        </div>
  )
}

export default Contact