import { Navigation } from '../components/Navigation'
import { Footer } from '../components/Footer'

export const HomePage = () => (
  <>
    <Navigation />
    
    {/* Hero Section */}
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div class="absolute inset-0 z-0">
        <div class="absolute top-20 left-10 w-72 h-72 bg-primary-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float"></div>
        <div class="absolute top-40 right-20 w-72 h-72 bg-accent-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float" style="animation-delay: 1s"></div>
        <div class="absolute bottom-20 left-1/2 w-72 h-72 bg-accent-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float" style="animation-delay: 2s"></div>
      </div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div class="animate-slide-down">
          <div class="inline-block mb-4 px-6 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
            <i class="fas fa-sparkles mr-2"></i>Introducing EduHub Pro
          </div>
        </div>
        
        <h1 class="text-5xl md:text-7xl font-display font-bold mb-8 animate-slide-up" style="color: #003049;">
          Smarter. Sharper. Stronger.
        </h1>
        
        <p class="text-2xl md:text-3xl font-semibold text-neutral-700 mb-6 max-w-4xl mx-auto animate-fade-in leading-relaxed" style="animation-delay: 0.2s">
          Your one-stop platform for managing your educational institution.
        </p>
        
        <p class="text-xl md:text-2xl text-neutral-500 mb-10 max-w-3xl mx-auto animate-fade-in leading-relaxed" style="animation-delay: 0.3s">
          A new experience built around speed, clarity, and intelligent tools. Designed to support every type of educational institution — powered by meaningful AI.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style="animation-delay: 0.4s">
          <a href="/contact" class="px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
            <i class="fas fa-rocket mr-2"></i>Explore Our Solutions
          </a>
          <a href="#demo" class="px-8 py-4 bg-white text-gray-700 border-2 border-gray-300 rounded-xl font-semibold text-lg hover:border-primary-500 hover:text-primary-600 transition-all duration-300">
            <i class="fas fa-play-circle mr-2"></i>Watch Demo
          </a>
        </div>

        {/* Stats */}
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 animate-fade-in" style="animation-delay: 0.5s">
          <div class="text-center">
            <div class="text-4xl font-bold text-primary-600 mb-2">10+</div>
            <div class="text-gray-600">Years Experience</div>
          </div>
          <div class="text-center">
            <div class="text-4xl font-bold text-primary-600 mb-2">500+</div>
            <div class="text-gray-600">Institutions</div>
          </div>
          <div class="text-center">
            <div class="text-4xl font-bold text-primary-600 mb-2">100K+</div>
            <div class="text-gray-600">Active Users</div>
          </div>
          <div class="text-center">
            <div class="text-4xl font-bold text-primary-600 mb-2">99.9%</div>
            <div class="text-gray-600">Uptime</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div class="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <i class="fas fa-chevron-down text-primary-600 text-2xl"></i>
      </div>
    </section>

    {/* What We Do Section */}
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            What We Do
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Smarter digital systems for education. EduHub Pro is an all-in-one platform that brings learning, communication, and daily operations into one connected, AI-enhanced system.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="group p-8 bg-gradient-to-br from-neutral-50 to-accent-50 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div class="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-900 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <i class="fas fa-university text-white text-2xl"></i>
            </div>
            <h3 class="text-2xl font-bold text-neutral-700 mb-4">Universities</h3>
            <p class="text-neutral-500 mb-4">
              Complete University Management System (UMS) supporting academic, administrative, and student processes across faculties.
            </p>
            <a href="/solutions/universities" class="text-primary-500 font-semibold hover:text-primary-900 transition-colors">
              Learn More <i class="fas fa-arrow-right ml-2"></i>
            </a>
          </div>

          <div class="group p-8 bg-gradient-to-br from-accent-50 to-neutral-50 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div class="w-16 h-16 bg-gradient-to-br from-accent-500 to-primary-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <i class="fas fa-school text-white text-2xl"></i>
            </div>
            <h3 class="text-2xl font-bold text-neutral-700 mb-4">Schools</h3>
            <p class="text-neutral-500 mb-4">
              Comprehensive School Management System (SMS) connecting teachers, students, parents, and administrators seamlessly.
            </p>
            <a href="/solutions/schools" class="text-accent-500 font-semibold hover:text-primary-500 transition-colors">
              Learn More <i class="fas fa-arrow-right ml-2"></i>
            </a>
          </div>

          <div class="group p-8 bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div class="w-16 h-16 bg-gradient-to-br from-primary-900 to-accent-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <i class="fas fa-baby text-white text-2xl"></i>
            </div>
            <h3 class="text-2xl font-bold text-neutral-700 mb-4">Nurseries & Pre-K</h3>
            <p class="text-neutral-500 mb-4">
              Specialized Preschool System managing daily routines, activities, communication, and safety for early learning centers.
            </p>
            <a href="/solutions/nurseries" class="text-primary-900 font-semibold hover:text-primary-500 transition-colors">
              Learn More <i class="fas fa-arrow-right ml-2"></i>
            </a>
          </div>
        </div>
      </div>
    </section>

    {/* Features Section */}
    <section class="py-20 bg-gradient-to-br from-neutral-50 to-accent-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            What EduHub Pro Offers
          </h2>
          <p class="text-xl text-gray-600">
            Comprehensive tools powered by intelligent AI
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: 'fa-user-graduate', title: 'Admissions & Student Affairs', desc: 'Streamlined applications, records, and student follow-up — powered by smart insights.' },
            { icon: 'fa-brain', title: 'Smart Learning & AI-Powered LMS', desc: 'Lessons, assignments, and progress tracking with intelligent support.' },
            { icon: 'fa-calendar-check', title: 'Attendance & Class Management', desc: 'Organized attendance, schedules, and classrooms — optimized with AI scheduling.' },
            { icon: 'fa-comments', title: 'Communication Hub', desc: 'Instant messages, updates, and announcements — supported by 24/7 AI assistance.' },
            { icon: 'fa-dollar-sign', title: 'Payments & Financial Follow-Up', desc: 'Clear, simple management of fees, refunds, and transactions.' },
            { icon: 'fa-shield-alt', title: 'Academic Integrity Tools', desc: 'AI Plagiarism Detector and AI Proctor for fair, secure assessments.' },
            { icon: 'fa-chart-line', title: 'Data & Performance Analytics', desc: 'Actionable insights for leadership through advanced analytics.' },
            { icon: 'fa-robot', title: '24/7 AI Assistant', desc: 'Intelligent chatbot providing instant support and guidance.' },
            { icon: 'fa-video', title: 'AI Video Creator', desc: 'Generate educational content with AI-powered video creation tools.' }
          ].map((feature, i) => (
            <div class="p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1" style={`animation-delay: ${i * 0.1}s`}>
              <div class="w-14 h-14 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center mb-4">
                <i class={`fas ${feature.icon} text-white text-xl`}></i>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p class="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose Us Section */}
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            Why Institutions Choose EduHub Pro
          </h2>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {[
            { icon: 'fa-headset', text: '24/7 Technical Support' },
            { icon: 'fa-chalkboard-teacher', text: 'Hands-on Training' },
            { icon: 'fa-rocket', text: 'Fast Onboarding' },
            { icon: 'fa-robot', text: 'AI That Simplifies' },
            { icon: 'fa-building', text: 'All Institution Types' },
            { icon: 'fa-globe', text: 'Trusted Worldwide' }
          ].map((item) => (
            <div class="text-center p-6 bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl hover:shadow-lg transition-all duration-300">
              <i class={`fas ${item.icon} text-4xl text-primary-600 mb-4`}></i>
              <p class="text-gray-900 font-semibold">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA Section */}
    <section class="py-20 bg-gradient-to-r from-primary-600 to-accent-600">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-4xl md:text-5xl font-display font-bold text-white mb-6">
          Ready to Transform Your Institution?
        </h2>
        <p class="text-xl text-white/90 mb-10">
          Join hundreds of institutions already using EduHub Pro to revolutionize education management
        </p>
        <a href="/contact" class="inline-block px-10 py-5 bg-white text-primary-600 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
          Request a Demo <i class="fas fa-arrow-right ml-2"></i>
        </a>
      </div>
    </section>

    <Footer />
  </>
)
