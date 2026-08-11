import BlogSection from '@/components/beforeLogin/DiseaseSection'
import FoodSection from '@/components/beforeLogin/FoodSection'
import Footer from '@/components/beforeLogin/Footer'
import Header from '@/components/beforeLogin/Header'
import LoginForm from '@/components/login/Form'
import React from 'react'

export default function page() {
  return (
    <div>
        <Header />
        <LoginForm />
        <BlogSection />
        <FoodSection />
        <Footer />
    </div>
  )
}
