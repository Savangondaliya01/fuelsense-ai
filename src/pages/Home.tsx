import Navbar from '../components/layout/Navbar'
import Hero from '../components/home/Hero'
import Statistics from '../components/home/Statistics'
import Features from '../components/home/Features'
import WhyChoose from '../components/home/WhyChoose'
import Dashboard from '../components/home/Dashboard'
import Testimonials from '../components/home/Testimonials'
import Pricing from '../components/home/Pricing'
import Faq from '../components/home/Faq'
import Contact from '../components/home/Contact'
import Footer from '../components/layout/Footer'

export default function Home() {
  return <div className="page-shell"><Navbar /><main><Hero /><Statistics /><Features /><WhyChoose /><Dashboard /><Testimonials /><Pricing /><Faq /><Contact /></main><Footer /></div>
}
