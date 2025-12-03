import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, Star, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'

// Import assets
import sportsImage from '../assets/sports-dynamic.jpg'
import workwearImage from '../assets/workwear-rugged.jpg'
import beekeepingImage from '../assets/beekeeping-serene.jpg'

const ProductCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const carouselRef = useRef(null)

  const products = [
    {
      id: 1,
      name: "Pro Athletic Jersey",
      category: "Sportswear",
      price: "$24.99",
      bulkPrice: "$18.99",
      image: sportsImage,
      rating: 4.8,
      description: "High-performance moisture-wicking jersey for professional athletes",
      features: ["Moisture-wicking", "Breathable fabric", "Custom branding available"],
      minOrder: 50
    },
    {
      id: 2,
      name: "Industrial Safety Vest",
      category: "Workwear",
      price: "$32.99",
      bulkPrice: "$24.99",
      image: workwearImage,
      rating: 4.9,
      description: "High-visibility safety vest meeting ANSI standards",
      features: ["ANSI compliant", "Reflective strips", "Durable construction"],
      minOrder: 25
    },
    {
      id: 3,
      name: "Professional Bee Suit",
      category: "Beekeeping",
      price: "$89.99",
      bulkPrice: "$69.99",
      image: beekeepingImage,
      rating: 4.7,
      description: "Premium protective suit for professional beekeepers",
      features: ["Full body protection", "Ventilated design", "Easy-clean fabric"],
      minOrder: 10
    },
    {
      id: 4,
      name: "Performance Running Shorts",
      category: "Sportswear",
      price: "$19.99",
      bulkPrice: "$14.99",
      image: sportsImage,
      rating: 4.6,
      description: "Lightweight running shorts with built-in compression",
      features: ["Compression liner", "Quick-dry fabric", "Reflective details"],
      minOrder: 100
    },
    {
      id: 5,
      name: "Heavy-Duty Work Gloves",
      category: "Workwear",
      price: "$12.99",
      bulkPrice: "$9.99",
      image: workwearImage,
      rating: 4.8,
      description: "Cut-resistant work gloves for industrial applications",
      features: ["Cut-resistant", "Grip coating", "Machine washable"],
      minOrder: 50
    },
    {
      id: 6,
      name: "Beehive Tool Kit",
      category: "Beekeeping",
      price: "$45.99",
      bulkPrice: "$34.99",
      image: beekeepingImage,
      rating: 4.9,
      description: "Complete tool set for hive maintenance and inspection",
      features: ["Stainless steel", "Ergonomic handles", "Carrying case included"],
      minOrder: 20
    }
  ]

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, products.length])

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + products.length) % products.length)
  }

  const goToSlide = (index) => {
    setCurrentIndex(index)
  }

  const handleMouseEnter = () => {
    setIsAutoPlaying(false)
  }

  const handleMouseLeave = () => {
    setIsAutoPlaying(true)
  }

  const getSlidePosition = (index) => {
    const diff = index - currentIndex
    const totalSlides = products.length
    
    if (diff === 0) return 'center'
    if (diff === 1 || diff === -(totalSlides - 1)) return 'right'
    if (diff === -1 || diff === totalSlides - 1) return 'left'
    return 'hidden'
  }

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)
    }

    if (hasHalfStar) {
      stars.push(<Star key="half" className="w-4 h-4 fill-yellow-400/50 text-yellow-400" />)
    }

    const remainingStars = 5 - Math.ceil(rating)
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-400" />)
    }

    return stars
  }

  return (
    <div className="py-20 px-4 bg-charcoal-light">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Products</h2>
          <p className="text-xl text-metallic-silver max-w-2xl mx-auto">
            Discover our most popular wholesale items with exclusive bulk pricing
          </p>
        </div>

        <div 
          className="relative"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          ref={carouselRef}
        >
          {/* 3D Carousel Container */}
          <div className="carousel-3d-container">
            <div className="carousel-3d-stage">
              {products.map((product, index) => {
                const position = getSlidePosition(index)
                
                return (
                  <div
                    key={product.id}
                    className={`carousel-3d-slide carousel-3d-slide--${position}`}
                    onClick={() => position !== 'center' && goToSlide(index)}
                  >
                    <div className="product-card">
                      <div className="product-image-container">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="product-image"
                        />
                        <div className="product-overlay">
                          <div className="product-category">{product.category}</div>
                        </div>
                      </div>
                      
                      <div className="product-content">
                        <h3 className="product-title">{product.name}</h3>
                        <div className="product-rating">
                          <div className="flex items-center space-x-1">
                            {renderStars(product.rating)}
                          </div>
                          <span className="text-sm text-metallic-silver ml-2">
                            ({product.rating})
                          </span>
                        </div>
                        
                        <p className="product-description">{product.description}</p>
                        
                        <div className="product-features">
                          {product.features.map((feature, idx) => (
                            <span key={idx} className="feature-tag">
                              {feature}
                            </span>
                          ))}
                        </div>
                        
                        <div className="product-pricing">
                          <div className="price-row">
                            <span className="regular-price">Regular: {product.price}</span>
                            <span className="bulk-price">Bulk: {product.bulkPrice}</span>
                          </div>
                          <div className="min-order">
                            Min. order: {product.minOrder} units
                          </div>
                        </div>
                        
                        <div className="product-actions">
                          <Button className="product-cta">
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            Get Quote
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Navigation Controls */}
          <button
            onClick={prevSlide}
            className="carousel-nav carousel-nav--prev"
            aria-label="Previous product"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={nextSlide}
            className="carousel-nav carousel-nav--next"
            aria-label="Next product"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Indicators */}
          <div className="carousel-indicators">
            {products.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`carousel-indicator ${
                  index === currentIndex ? 'carousel-indicator--active' : ''
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .carousel-3d-container {
          perspective: 1200px;
          height: 600px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          max-width: 1000px;
        }

        .carousel-3d-stage {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
        }

        .carousel-3d-slide {
          position: absolute;
          width: 350px;
          height: 500px;
          transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1);
          cursor: pointer;
        }

        .carousel-3d-slide--center {
          transform: translateX(-50%) translateZ(0px) rotateY(0deg);
          left: 50%;
          z-index: 10;
          cursor: default;
        }

        .carousel-3d-slide--left {
          transform: translateX(-100%) translateZ(-200px) rotateY(45deg);
          left: 30%;
          z-index: 5;
          opacity: 0.7;
        }

        .carousel-3d-slide--right {
          transform: translateX(0%) translateZ(-200px) rotateY(-45deg);
          left: 70%;
          z-index: 5;
          opacity: 0.7;
        }

        .carousel-3d-slide--hidden {
          transform: translateX(-50%) translateZ(-400px) rotateY(0deg);
          left: 50%;
          z-index: 1;
          opacity: 0;
        }

        .product-card {
          background: var(--charcoal);
          border-radius: 16px;
          overflow: hidden;
          height: 100%;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
        }

        .carousel-3d-slide--center .product-card {
          border-color: var(--electric-blue);
          box-shadow: 0 25px 50px rgba(0, 212, 255, 0.2);
        }

        .product-image-container {
          position: relative;
          height: 200px;
          overflow: hidden;
        }

        .product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .carousel-3d-slide:hover .product-image {
          transform: scale(1.05);
        }

        .product-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.7) 100%);
          display: flex;
          align-items: flex-end;
          padding: 16px;
        }

        .product-category {
          background: var(--electric-blue);
          color: var(--charcoal);
          font-size: 12px;
          font-weight: 600;
          padding: 4px 8px;
          border-radius: 4px;
          text-transform: uppercase;
        }

        .product-content {
          padding: 20px;
          height: calc(100% - 200px);
          display: flex;
          flex-direction: column;
        }

        .product-title {
          font-size: 18px;
          font-weight: 700;
          color: white;
          margin-bottom: 8px;
        }

        .product-rating {
          display: flex;
          align-items: center;
          margin-bottom: 12px;
        }

        .product-description {
          color: var(--metallic-silver);
          font-size: 14px;
          line-height: 1.4;
          margin-bottom: 12px;
          flex-grow: 1;
        }

        .product-features {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 16px;
        }

        .feature-tag {
          background: rgba(0, 212, 255, 0.1);
          color: var(--electric-blue);
          font-size: 11px;
          padding: 2px 6px;
          border-radius: 4px;
          border: 1px solid rgba(0, 212, 255, 0.3);
        }

        .product-pricing {
          margin-bottom: 16px;
        }

        .price-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 4px;
        }

        .regular-price {
          color: var(--metallic-silver);
          font-size: 14px;
          text-decoration: line-through;
        }

        .bulk-price {
          color: var(--electric-blue);
          font-size: 16px;
          font-weight: 700;
        }

        .min-order {
          color: var(--metallic-silver);
          font-size: 12px;
        }

        .product-cta {
          width: 100%;
          background: var(--electric-blue);
          color: var(--charcoal);
          font-weight: 600;
          padding: 12px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .product-cta:hover {
          background: var(--electric-blue-light);
          transform: translateY(-2px);
        }

        .carousel-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(0, 212, 255, 0.2);
          border: 2px solid var(--electric-blue);
          color: white;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
          z-index: 20;
        }

        .carousel-nav:hover {
          background: var(--electric-blue);
          color: var(--charcoal);
          transform: translateY(-50%) scale(1.1);
        }

        .carousel-nav--prev {
          left: -25px;
        }

        .carousel-nav--next {
          right: -25px;
        }

        .carousel-indicators {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-top: 40px;
        }

        .carousel-indicator {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.3);
          background: transparent;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .carousel-indicator--active {
          background: var(--electric-blue);
          border-color: var(--electric-blue);
          transform: scale(1.2);
        }

        @media (max-width: 768px) {
          .carousel-3d-container {
            height: 500px;
          }

          .carousel-3d-slide {
            width: 280px;
            height: 420px;
          }

          .carousel-nav {
            width: 40px;
            height: 40px;
          }

          .carousel-nav--prev {
            left: -20px;
          }

          .carousel-nav--next {
            right: -20px;
          }

          .product-content {
            padding: 16px;
          }

          .product-title {
            font-size: 16px;
          }

          .product-description {
            font-size: 13px;
          }
        }
      `}</style>
    </div>
  )
}

export default ProductCarousel

