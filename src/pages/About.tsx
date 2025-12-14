import { Navigation } from '../components/Navigation'
import { Footer } from '../components/Footer'

export const AboutPage = () => (
  <>
    <Navigation />
    
    <section class="relative pt-32 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-5xl md:text-6xl font-display font-bold text-white mb-6">
          About EduHub Pro
        </h1>
        <p class="text-xl text-white/90 max-w-3xl mx-auto">
          10 Years of Innovation in Education Technology
        </p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 class="text-4xl font-display font-bold text-gray-900 mb-6">Who We Are</h2>
            <p class="text-lg text-gray-600 mb-4">
              EduHub Pro is a digital solutions company dedicated to transforming how educational institutions operate, communicate, and grow.
            </p>
            <p class="text-lg text-gray-600">
              For the past 10 years, our focus has been on building smart, reliable platforms that support learning and administration across all levels of education.
            </p>
          </div>
          <div class="bg-gradient-to-br from-primary-100 to-accent-100 p-12 rounded-2xl text-center">
            <div class="text-6xl font-bold text-primary-600 mb-2">10+</div>
            <div class="text-xl text-gray-700 font-semibold">Years of Excellence</div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div class="bg-gradient-to-br from-accent-50 to-accent-50 p-12 rounded-2xl text-center order-2 lg:order-1">
            <i class="fas fa-lightbulb text-6xl text-accent-500 mb-4"></i>
            <div class="text-xl text-gray-700 font-semibold">Innovation-Driven</div>
          </div>
          <div class="order-1 lg:order-2">
            <h2 class="text-4xl font-display font-bold text-gray-900 mb-6">Why We Are Here</h2>
            <p class="text-lg text-gray-600">
              Educational institutions — universities, schools, nurseries, and Pre-K centers — need tools that connect people, data, and learning in one place. EduHub Pro develops solutions that make this possible: clear, reliable, and ready for everyday use.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div class="p-8 bg-gradient-to-br from-neutral-50 to-accent-50 rounded-2xl">
            <div class="w-16 h-16 bg-gradient-to-br from-neutral-500 to-primary-500 rounded-2xl flex items-center justify-center mb-6">
              <i class="fas fa-bullseye text-white text-2xl"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p class="text-gray-600 text-lg">
              To turn everyday educational work into a simple, connected, and intelligent experience through innovative digital solutions designed for real institutional needs.
            </p>
          </div>

          <div class="p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl">
            <div class="w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mb-6">
              <i class="fas fa-eye text-white text-2xl"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p class="text-gray-600 text-lg">
              To lead the evolution of education by empowering every institution to perform at its best — today and in the future.
            </p>
          </div>
        </div>

        <div class="bg-gradient-to-r from-primary-500 to-accent-500 p-12 rounded-2xl text-center">
          <h2 class="text-3xl font-display font-bold text-white mb-6">Our Core Values</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: 'fa-lightbulb', text: 'Innovation' },
              { icon: 'fa-heart', text: 'Dedication' },
              { icon: 'fa-users', text: 'Collaboration' },
              { icon: 'fa-star', text: 'Excellence' }
            ].map((value) => (
              <div class="text-center">
                <i class={`fas ${value.icon} text-4xl text-white mb-3`}></i>
                <div class="text-lg font-semibold text-white">{value.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section class="py-20 bg-gradient-to-br from-gray-50 to-neutral-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-4xl font-display font-bold text-gray-900 mb-12">By The Numbers</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: '500+', label: 'Institutions Served' },
            { number: '100K+', label: 'Active Users' },
            { number: '25+', label: 'Countries' },
            { number: '99.9%', label: 'Uptime' }
          ].map((stat) => (
            <div class="p-8 bg-white rounded-2xl shadow-lg">
              <div class="text-4xl font-bold text-primary-600 mb-2">{stat.number}</div>
              <div class="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section class="py-20 bg-gradient-to-r from-primary-600 to-accent-600">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-4xl font-display font-bold text-white mb-6">
          Ready to Transform Your Institution?
        </h2>
        <p class="text-xl text-white/90 mb-10">
          Join the education revolution and see what EduHub Pro can do for you
        </p>
        <a href="/contact" class="inline-block px-10 py-5 bg-white text-primary-600 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
          Request a Demo <i class="fas fa-arrow-right ml-2"></i>
        </a>
      </div>
    </section>

    <Footer />
  </>
)
