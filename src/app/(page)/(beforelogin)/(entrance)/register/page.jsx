import BlogSection from '@/components/beforeLogin/DiseaseSection'
import FoodSection from '@/components/beforeLogin/FoodSection'
import Footer from '@/components/beforeLogin/Footer'
import Header from '@/components/beforeLogin/Header'
import RegisterForm from '@/components/register/Form'
import React from 'react'

export default function page() {

  return (
    <div>
        <Header />
        <RegisterForm />
        <BlogSection />
        <FoodSection />
        <Footer />
    </div>
  )
}
