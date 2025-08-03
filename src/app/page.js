'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Navigation from '../components/Navigation'

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [selectedFeature, setSelectedFeature] = useState(null)
  const [scrollY, setScrollY] = useState(0)
  const [visibleSections, setVisibleSections] = useState(new Set())

  useEffect(() => {
    setIsVisible(true)
    
    // Check authentication status
    const authStatus = localStorage.getItem('isAuthenticated')
    setIsAuthenticated(authStatus === 'true')

    // Scroll animation handler
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    // Intersection Observer for section animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisibleSections(prev => new Set([...prev, entry.target.id]))
        }
      })
    }, observerOptions)

    // Observe all sections with delay to ensure DOM is ready
    setTimeout(() => {
      const sections = document.querySelectorAll('[data-animate]')
      sections.forEach(section => observer.observe(section))
    }, 100)

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  // Temporary function for testing login
  const handleTestLogin = () => {
    const testProfile = {
      name: 'John Doe',
      username: 'johndoe123',
      email: 'john@greenfarming.id',
      avatar: null
    }
    localStorage.setItem('isAuthenticated', 'true')
    localStorage.setItem('userProfile', JSON.stringify(testProfile))
    setIsAuthenticated(true)
  }

  const handleFeatureClick = (feature) => {
    if (!isAuthenticated) {
      setSelectedFeature(feature)
      setShowAuthModal(true)
    } else {
      window.location.href = feature.href
    }
  }

  const features = [
    {
      icon: '🌱',
      title: 'Manajemen Tanaman',
      description: 'Kelola data tanaman dengan sistem monitoring terintegrasi',
      href: '/tanaman'
    },
    {
      icon: '🌾',
      title: 'Pencatatan Panen',
      description: 'Catat hasil panen dengan sensor IoT timbangan otomatis',
      href: '/panen'
    },
    {
      icon: '💰',
      title: 'Analisis Keuangan',
      description: 'Monitor pendapatan dan profitabilitas usaha pertanian',
      href: '/pendapatan'
    },
    {
      icon: '📊',
      title: 'Laporan Komprehensif',
      description: 'Dapatkan insight mendalam tentang performa usaha',
      href: '/laporan'
    }
  ]

  const stats = [
    { label: 'Tanaman Terdaftar', value: '2,847', icon: '🌱' },
    { label: 'Total Panen', value: '6,220 Kg', icon: '🌾' },
    { label: 'Pendapatan', value: 'Rp 7.4M', icon: '💰' },
    { label: 'Efisiensi', value: '94.5%', icon: '📈' }
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Custom CSS for scroll animations */}
      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(60px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-60px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(60px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes staggerFadeIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slide-up {
          animation: slideInUp 0.8s ease-out forwards;
        }

        .animate-slide-left {
          animation: slideInLeft 0.8s ease-out forwards;
        }

        .animate-slide-right {
          animation: slideInRight 0.8s ease-out forwards;
        }

        .animate-fade-scale {
          animation: fadeInScale 0.8s ease-out forwards;
        }

        .animate-stagger {
          animation: staggerFadeIn 0.6s ease-out forwards;
        }

        .parallax-bg {
          transform: translateY(${scrollY * 0.5}px);
        }

        .parallax-slow {
          transform: translateY(${scrollY * 0.3}px);
        }

        .parallax-fast {
          transform: translateY(${scrollY * 0.7}px);
        }

        .section-hidden {
          opacity: 0;
          transform: translateY(60px);
        }

        .section-visible {
          opacity: 1;
          transform: translateY(0);
          transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
      `}</style>

      {/* Hero Section with Video Background */}
      <div className="relative">
        {/* Background Video for Hero Section */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            filter: 'brightness(0.7) contrast(1.2) saturate(1.1)'
          }}
        >
          <source src="/background-video.mp4" type="video/mp4" />
          {/* Fallback to image if video fails */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed w-full h-full"
            style={{
              backgroundImage: "url('/background.png')",
              filter: 'brightness(0.7) contrast(1.2) saturate(1.1)'
            }}
          ></div>
        </video>
        
        {/* Enhanced Background Overlay for Video */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/25 via-green-800/15 to-teal-900/25"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20"></div>
        
        {/* Refined Background Animation for Video with Parallax */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Elegant Floating Orbs with Parallax - Reduced opacity */}
          <div className="absolute top-20 left-20 w-80 h-80 bg-gradient-to-r from-emerald-400/8 to-green-400/8 rounded-full filter blur-3xl animate-blob parallax-slow"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-r from-teal-400/6 to-cyan-400/6 rounded-full filter blur-3xl animate-blob-reverse animation-delay-2000 parallax-bg"></div>
          <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-gradient-to-r from-green-500/8 to-emerald-500/8 rounded-full filter blur-3xl animate-blob animation-delay-4000 parallax-fast"></div>
          
          {/* Subtle Floating Elements with Parallax - Reduced count and opacity */}
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={`absolute text-lg opacity-5 animate-float text-white/40 ${i % 3 === 0 ? 'parallax-slow' : i % 3 === 1 ? 'parallax-bg' : 'parallax-fast'}`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${15 + Math.random() * 10}s`
              }}
            >
              {['🌱', '🌿', '🍃', '🌾'][Math.floor(Math.random() * 4)]}
            </div>
          ))}
          
          {/* Refined Grid Pattern - Very subtle */}
          <div className="absolute inset-0 opacity-2" style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}></div>
        </div>

        {/* Navigation */}
        <Navigation currentPage="home" />

        {/* Enhanced Hero Section */}
        <section className="relative py-24 lg:py-40 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center">
              {/* Hero Badge with Animation */}
              <div className={`inline-flex items-center px-6 py-3 rounded-full bg-emerald-500/30 backdrop-blur-md border border-emerald-400/50 mb-8 shadow-lg transition-all duration-1000 ${isVisible ? 'animate-fade-scale' : 'opacity-0'}`}>
                <span className="text-emerald-100 text-sm font-semibold drop-shadow-sm">🚀 Platform IoT Terdepan untuk Pertanian Modern</span>
              </div>
              
              {/* Main Heading with Staggered Animation */}
              <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                <span className={`block text-white drop-shadow-2xl transition-all duration-1000 delay-200 ${isVisible ? 'animate-slide-up' : 'opacity-0 translate-y-10'}`}>Pertanian Pintar</span>
                <span className={`block text-white drop-shadow-2xl transition-all duration-1000 delay-400 ${isVisible ? 'animate-slide-up' : 'opacity-0 translate-y-10'}`}>dengan</span>
                <span className={`block bg-gradient-to-r from-emerald-300 via-green-300 to-teal-300 bg-clip-text text-transparent animate-gradient drop-shadow-lg transition-all duration-1000 delay-600 ${isVisible ? 'animate-slide-up' : 'opacity-0 translate-y-10'}`}>
                  GreenFarming
                </span>
              </h1>
              
              {/* Subtitle with Animation */}
              <p className={`text-xl md:text-2xl text-white mb-12 max-w-4xl mx-auto leading-relaxed font-light drop-shadow-lg transition-all duration-1000 delay-800 ${isVisible ? 'animate-slide-up' : 'opacity-0 translate-y-10'}`}>
                Revolusi sistem manajemen pertanian dengan teknologi IoT terintegrasi untuk 
                <span className="text-emerald-200 font-semibold"> meningkatkan produktivitas</span> dan 
                <span className="text-green-200 font-semibold"> profitabilitas</span> usaha Anda
              </p>
              
              {/* CTA Buttons with Animation */}
              <div className={`flex flex-col sm:flex-row gap-6 justify-center items-center transition-all duration-1000 delay-1000 ${isVisible ? 'animate-slide-up' : 'opacity-0 translate-y-10'}`}>
                {!isAuthenticated ? (
                  <>
                    <Link 
                      href="/auth/signup"
                      className="group bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white px-10 py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-2xl hover:shadow-emerald-500/50 hover:scale-105 flex items-center space-x-3 backdrop-blur-sm border border-emerald-500/20"
                    >
                      <span>Mulai Sekarang</span>
                      <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </Link>
                    <button 
                      onClick={handleTestLogin}
                      className="group bg-white/20 backdrop-blur-md hover:bg-white/30 text-white px-10 py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-white/20 hover:scale-105 flex items-center space-x-3 border border-white/30"
                    >
                      <span>Demo Login</span>
                      <svg className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </button>
                  </>
                ) : (
                  <Link 
                    href="/dashboard"
                    className="group bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white px-10 py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-2xl hover:shadow-emerald-500/50 hover:scale-105 flex items-center space-x-3 backdrop-blur-sm border border-emerald-500/20"
                  >
                    <span>Buka Dashboard</span>
                    <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Enhanced Stats Section */}
      <section id="stats" className="py-20 bg-white relative overflow-hidden" data-animate>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className={`text-center group transition-all duration-700 delay-${index * 100} ${
                  visibleSections.has('stats') ? 'animate-stagger' : 'opacity-0 translate-y-8'
                }`}
              >
                <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105 border border-emerald-100">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors duration-300">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 font-medium">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section id="features" className="py-24 bg-gradient-to-br from-gray-50 to-emerald-50 relative overflow-hidden" data-animate>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold text-gray-900 mb-6 transition-all duration-700 ${
              visibleSections.has('features') ? 'animate-slide-up' : 'opacity-0 translate-y-8'
            }`}>
              Fitur Unggulan
            </h2>
            <p className={`text-xl text-gray-600 max-w-3xl mx-auto transition-all duration-700 delay-200 ${
              visibleSections.has('features') ? 'animate-slide-up' : 'opacity-0 translate-y-8'
            }`}>
              Teknologi canggih untuk mengoptimalkan setiap aspek usaha pertanian Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className={`group cursor-pointer transition-all duration-700 delay-${index * 100} ${
                  visibleSections.has('features') ? 'animate-stagger' : 'opacity-0 translate-y-8'
                }`}
                onClick={() => handleFeatureClick(feature)}
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-105 group-hover:-translate-y-2 border border-gray-100 h-full">
                  <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-emerald-600 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="mt-6 flex items-center text-emerald-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                    <span>Pelajari lebih lanjut</span>
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced About Section */}
      <section id="about" className="py-24 bg-white relative overflow-hidden" data-animate>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className={`transition-all duration-700 ${
              visibleSections.has('about') ? 'animate-slide-left' : 'opacity-0 translate-x-8'
            }`}>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Mengapa Memilih GreenFarming?
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Platform terintegrasi yang menggabungkan teknologi IoT, analisis data, dan manajemen modern untuk mengoptimalkan hasil pertanian Anda.
              </p>
              <div className="space-y-6">
                {[
                  { icon: '🔬', title: 'Teknologi IoT Canggih', desc: 'Sensor real-time untuk monitoring kondisi tanaman' },
                  { icon: '📊', title: 'Analisis Data Mendalam', desc: 'Insight berbasis data untuk keputusan yang tepat' },
                  { icon: '💡', title: 'Otomatisasi Pintar', desc: 'Sistem otomatis untuk efisiensi maksimal' }
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4 group">
                    <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="text-gray-600">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className={`transition-all duration-700 delay-300 ${
              visibleSections.has('about') ? 'animate-slide-right' : 'opacity-0 translate-x-8'
            }`}>
              <div className="relative">
                <div className="w-full h-96 bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl shadow-2xl flex items-center justify-center border border-emerald-100">
                  <Image 
                    src="/about-image.jpg" 
                    alt="Smart Farming Technology" 
                    width={400}
                    height={384}
                    className="rounded-2xl w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl flex flex-col items-center justify-center" style={{display: 'none'}}>
                    {/* Logo fallback - same as navbar */}
                    <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg mb-6">
                      <Image 
                        src="/logo-new.png" 
                        alt="GreenFarming Logo" 
                        width={64}
                        height={64}
                        className="w-16 h-16 object-contain"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                      <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center" style={{display: 'none'}}>
                        <span className="text-white font-bold text-2xl">🌱</span>
                      </div>
                    </div>
                    <div className="text-center">
                      <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent mb-2">
                        GreenFarming
                      </h3>
                      <p className="text-gray-600 font-medium">
                        Teknologi Pertanian Modern
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-green-500/10 rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Contact Section */}
      <section id="contact" className="py-24 bg-gradient-to-br from-emerald-900 to-green-800 text-white relative overflow-hidden" data-animate>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 transition-all duration-700 ${
              visibleSections.has('contact') ? 'animate-slide-up' : 'opacity-0 translate-y-8'
            }`}>
              Siap Memulai Pertanian Pintar?
            </h2>
            <p className={`text-xl mb-12 max-w-3xl mx-auto leading-relaxed transition-all duration-700 delay-200 ${
              visibleSections.has('contact') ? 'animate-slide-up' : 'opacity-0 translate-y-8'
            }`}>
              Bergabunglah dengan ribuan petani yang telah merasakan manfaat teknologi GreenFarming
            </p>
            <div className={`flex flex-col sm:flex-row gap-6 justify-center items-center transition-all duration-700 delay-400 ${
              visibleSections.has('contact') ? 'animate-slide-up' : 'opacity-0 translate-y-8'
            }`}>
              {!isAuthenticated ? (
                <>
                  <Link 
                    href="/auth/signup"
                    className="group bg-white text-emerald-900 px-10 py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center space-x-3"
                  >
                    <span>Daftar Gratis</span>
                    <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                  <Link 
                    href="/auth/signin"
                    className="group bg-transparent border-2 border-white text-white px-10 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:bg-white hover:text-emerald-900 flex items-center space-x-3"
                  >
                    <span>Masuk</span>
                  </Link>
                </>
              ) : (
                <Link 
                  href="/dashboard"
                  className="group bg-white text-emerald-900 px-10 py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center space-x-3"
                >
                  <span>Buka Dashboard</span>
                  <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">🌱</span>
                </div>
                <span className="text-2xl font-bold">GreenFarming</span>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Platform IoT terdepan untuk pertanian modern. Meningkatkan produktivitas dan profitabilitas usaha pertanian dengan teknologi canggih.
              </p>
              <div className="flex space-x-4">
                {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                  <a 
                    key={social}
                    href="#" 
                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors duration-300"
                  >
                    <span className="text-sm">📱</span>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-6">Produk</h3>
              <ul className="space-y-3">
                {['Manajemen Tanaman', 'Pencatatan Panen', 'Analisis Keuangan', 'Laporan'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-6">Perusahaan</h3>
              <ul className="space-y-3">
                {['Tentang Kami', 'Karir', 'Blog', 'Kontak'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 GreenFarming. Semua hak dilindungi.
            </p>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Akses Terbatas</h3>
            <p className="text-gray-600 mb-6">
              Untuk mengakses fitur <strong>{selectedFeature?.title}</strong>, Anda perlu masuk atau mendaftar terlebih dahulu.
            </p>
            <div className="flex space-x-4">
              <Link 
                href="/auth/signin"
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-medium text-center transition-colors duration-300"
              >
                Masuk
              </Link>
              <Link 
                href="/auth/signup"
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 py-3 rounded-lg font-medium text-center transition-colors duration-300"
              >
                Daftar
              </Link>
            </div>
            <button 
              onClick={() => setShowAuthModal(false)}
              className="w-full mt-4 text-gray-500 hover:text-gray-700 transition-colors duration-300"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  )
}