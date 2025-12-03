import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { ShoppingCart, Users, Shield, Award, Star, ArrowRight, Play, Menu, X, ChevronDown } from 'lucide-react'
import ProductCarousel from './components/ProductCarousel.jsx'
import './App.css'

// Import assets
import sportsImage from './assets/sports-dynamic.jpg'
import workwearImage from './assets/workwear-rugged.jpg'
import beekeepingImage from './assets/beekeeping-serene.jpg'

function App() {
  const [currentHeroImage, setCurrentHeroImage] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const heroImages = [
    { src: sportsImage, title: "Dynamic Sportswear", subtitle: "Performance gear for athletes" },
    { src: workwearImage, title: "Rugged Workwear", subtitle: "Durable protection for professionals" },
    { src: beekeepingImage, title: "Beekeeping Equipment", subtitle: "Premium tools for apiculture" }
  ]

  // Auto-rotate hero images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroImage((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glassmorphism">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-cyan-400">Robosports</h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#sportswear" className="nav-link">
                  <span className="nav-icon">🏃</span>
                  Sportswear
                </a>
                <a href="#workwear" className="nav-link">
                  <span className="nav-icon">👷</span>
                  Workwear
                </a>
                <a href="#beekeeping" className="nav-link">
                  <span className="nav-icon">🐝</span>
                  Beekeeping
                </a>
                <a href="#wholesale" className="nav-link">
                  <ShoppingCart className="w-4 h-4 inline mr-2" />
                  Wholesale
                </a>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white hover:text-cyan-400 transition-colors"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden glassmorphism-mobile">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#sportswear" className="mobile-nav-link">Sportswear</a>
              <a href="#workwear" className="mobile-nav-link">Workwear</a>
              <a href="#beekeeping" className="mobile-nav-link">Beekeeping</a>
              <a href="#wholesale" className="mobile-nav-link">Wholesale</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Cinematic Effect */}
        <div className="absolute inset-0">
          <div className="relative w-full h-full">
            {heroImages.map((image, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === currentHeroImage ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/60 to-transparent"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 hero-title">
            Premium B2B
            <span className="text-cyan-400 block">Wholesale</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-2xl mx-auto">
            {heroImages[currentHeroImage].subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="hero-cta-primary">
              Request Wholesale Prices
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button variant="outline" className="hero-cta-secondary">
              <Play className="mr-2 w-5 h-5" />
              Watch Demo
            </Button>
          </div>
        </div>

        {/* Hero Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentHeroImage(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentHeroImage ? 'bg-cyan-400' : 'bg-white/30'
              }`}
            />
          ))}
        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/70" />
        </div>
      </section>

      {/* Interactive 3D Product Carousel */}
      <ProductCarousel />

      {/* Product Categories */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Categories</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Discover our comprehensive range of professional-grade equipment and apparel
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Sportswear */}
            <div className="category-card" id="sportswear">
              <div className="category-image">
                <img src={sportsImage} alt="Sportswear" className="w-full h-64 object-cover rounded-t-lg" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-cyan-400">Sportswear</h3>
                <p className="text-gray-300 mb-4">
                  High-performance athletic wear designed for professional athletes and sports teams.
                </p>
                <ul className="text-sm space-y-2 mb-6">
                  <li>• Moisture-wicking fabrics</li>
                  <li>• Custom team branding</li>
                  <li>• Bulk order discounts</li>
                </ul>
                <Button className="w-full category-btn">
                  Explore Sportswear
                </Button>
              </div>
            </div>

            {/* Workwear */}
            <div className="category-card" id="workwear">
              <div className="category-image">
                <img src={workwearImage} alt="Workwear" className="w-full h-64 object-cover rounded-t-lg" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-cyan-400">Workwear</h3>
                <p className="text-gray-300 mb-4">
                  Durable and protective clothing for industrial and construction environments.
                </p>
                <ul className="text-sm space-y-2 mb-6">
                  <li>• Safety compliance certified</li>
                  <li>• Reinforced construction</li>
                  <li>• Corporate customization</li>
                </ul>
                <Button className="w-full category-btn">
                  Explore Workwear
                </Button>
              </div>
            </div>

            {/* Beekeeping */}
            <div className="category-card" id="beekeeping">
              <div className="category-image">
                <img src={beekeepingImage} alt="Beekeeping" className="w-full h-64 object-cover rounded-t-lg" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-cyan-400">Beekeeping</h3>
                <p className="text-gray-300 mb-4">
                  Professional apiculture equipment and protective gear for beekeepers.
                </p>
                <ul className="text-sm space-y-2 mb-6">
                  <li>• Premium protective suits</li>
                  <li>• Professional-grade tools</li>
                  <li>• Educational resources</li>
                </ul>
                <Button className="w-full category-btn">
                  Explore Beekeeping
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Trusted by Industry Leaders</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="trust-badge">
              <Shield className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Quality Assured</h3>
              <p className="text-sm text-gray-300">ISO certified products</p>
            </div>
            <div className="trust-badge">
              <Users className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">10,000+ Clients</h3>
              <p className="text-sm text-gray-300">Worldwide partnerships</p>
            </div>
            <div className="trust-badge">
              <Award className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Industry Awards</h3>
              <p className="text-sm text-gray-300">Excellence recognized</p>
            </div>
            <div className="trust-badge">
              <Star className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">5-Star Rating</h3>
              <p className="text-sm text-gray-300">Customer satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bulk Order Highlights */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Bulk Order Benefits</h2>
            <p className="text-xl text-gray-300">Scale your business with our wholesale advantages</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bulk-benefit">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-3">Volume Discounts</h3>
              <p className="text-gray-300">Save up to 40% on bulk orders over 100 units</p>
            </div>
            <div className="bulk-benefit">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="text-xl font-bold mb-3">Free Shipping</h3>
              <p className="text-gray-300">Complimentary delivery on orders over $500</p>
            </div>
            <div className="bulk-benefit">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-3">Fast Turnaround</h3>
              <p className="text-gray-300">2-5 business days processing time</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-cyan-600 to-cyan-800" id="wholesale">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-4 text-white">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-white/90">
            Join thousands of businesses who trust Robosports for their wholesale needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="cta-primary">
              Request Wholesale Prices
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button variant="outline" className="cta-secondary">
              Contact Sales Team
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-cyan-400">Robosports</h3>
              <p className="text-gray-300">
                Your trusted partner for premium wholesale sportswear, workwear, and beekeeping equipment.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#sportswear" className="hover:text-cyan-400 transition-colors">Sportswear</a></li>
                <li><a href="#workwear" className="hover:text-cyan-400 transition-colors">Workwear</a></li>
                <li><a href="#beekeeping" className="hover:text-cyan-400 transition-colors">Beekeeping</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Shipping Info</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Returns</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2024 Robosports. All rights reserved. | Premium B2B Wholesale Solutions</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

