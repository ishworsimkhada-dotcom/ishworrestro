import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Story from './components/Story'
import MenuSection from './components/MenuSection'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="font-body">
      <Navbar />
      <main>
        <Hero />
        <Story />
        <MenuSection />
      </main>
      <Contact />
    </div>
  )
}
