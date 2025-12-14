import { Navigation } from '../components/Navigation'
import { Footer } from '../components/Footer'

export const ContactPage = () => (
  <>
    <Navigation />
    
    <section class="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-primary-800 to-accent-900">
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-5xl md:text-6xl font-display font-bold text-white mb-6">
          Get In Touch
        </h1>
        <p class="text-xl text-white/90 max-w-3xl mx-auto">
          Interested in working with us? Whether you're a university, school, nursery, or organization looking to partner, our team is ready to connect.
        </p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div class="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-2xl">
            <h2 class="text-3xl font-display font-bold text-gray-900 mb-6">Send Us a Message</h2>
            <form id="contact-form" class="space-y-6">
              <div>
                <label class="block text-gray-700 font-semibold mb-2">Name *</label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  class="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none transition-colors"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label class="block text-gray-700 font-semibold mb-2">Email *</label>
                <input 
                  type="email" 
                  name="email" 
                  required 
                  class="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label class="block text-gray-700 font-semibold mb-2">Institution / Organization *</label>
                <input 
                  type="text" 
                  name="institution" 
                  required 
                  class="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none transition-colors"
                  placeholder="Your institution name"
                />
              </div>

              <div>
                <label class="block text-gray-700 font-semibold mb-2">Institution Type</label>
                <select 
                  name="type" 
                  class="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none transition-colors"
                >
                  <option value="">Select type...</option>
                  <option value="university">University</option>
                  <option value="school">School</option>
                  <option value="nursery">Nursery / Pre-K</option>
                  <option value="training">Training Organization</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label class="block text-gray-700 font-semibold mb-2">Your Message *</label>
                <textarea 
                  name="message" 
                  required 
                  rows="5"
                  class="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none transition-colors"
                  placeholder="Tell us about your needs..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                class="w-full px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                <i class="fas fa-paper-plane mr-2"></i>Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div>
            <div class="mb-8">
              <h2 class="text-3xl font-display font-bold text-gray-900 mb-6">Contact Information</h2>
              <div class="space-y-6">
                <div class="flex items-start">
                  <div class="w-12 h-12 bg-gradient-to-br from-primary-900 to-primary-500 rounded-xl flex items-center justify-center mr-4">
                    <i class="fas fa-envelope text-white text-lg"></i>
                  </div>
                  <div>
                    <div class="font-semibold text-gray-900 mb-1">Email</div>
                    <a href="mailto:info@eduhub-pro.com" class="text-primary-500 hover:text-primary-600 block">info@eduhub-pro.com</a>
                  </div>
                </div>

                <div class="flex items-start">
                  <div class="w-12 h-12 bg-gradient-to-br from-primary-900 to-primary-500 rounded-xl flex items-center justify-center mr-4">
                    <i class="fas fa-phone text-white text-lg"></i>
                  </div>
                  <div>
                    <div class="font-semibold text-gray-900 mb-1">Phone</div>
                    <a href="tel:+201011122496" class="text-primary-500 hover:text-primary-600">+20 101 112 2496</a>
                  </div>
                </div>

                <div class="flex items-start">
                  <div class="w-12 h-12 bg-gradient-to-br from-primary-900 to-primary-500 rounded-xl flex items-center justify-center mr-4">
                    <i class="fas fa-clock text-white text-lg"></i>
                  </div>
                  <div>
                    <div class="font-semibold text-gray-900 mb-1">Business Hours</div>
                    <div class="text-gray-600">Sunday - Thursday: 9:00 AM - 6:00 PM</div>
                    <div class="text-gray-600">24/7 Support Available</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="p-8 bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl">
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Request a Demo</h3>
              <p class="text-gray-600 mb-6">
                See EduHub Pro in action! Our team will walk you through the platform, answer your questions, and help you explore the tools that best fit your institution's needs.
              </p>
              <button class="w-full px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-xl font-bold hover:shadow-xl hover:scale-105 transition-all duration-300">
                <i class="fas fa-video mr-2"></i>Schedule Demo Call
              </button>
            </div>

            <div class="mt-8">
              <h3 class="text-xl font-bold text-gray-900 mb-4">Connect With Us</h3>
              <div class="flex space-x-4">
                <a href="#" class="w-12 h-12 bg-gradient-to-br from-primary-900 to-primary-500 rounded-xl flex items-center justify-center hover:scale-110 transition-transform duration-300">
                  <i class="fab fa-linkedin text-white"></i>
                </a>
                <a href="#" class="w-12 h-12 bg-gradient-to-br from-primary-900 to-primary-500 rounded-xl flex items-center justify-center hover:scale-110 transition-transform duration-300">
                  <i class="fab fa-facebook text-white"></i>
                </a>
                <a href="#" class="w-12 h-12 bg-gradient-to-br from-primary-900 to-primary-500 rounded-xl flex items-center justify-center hover:scale-110 transition-transform duration-300">
                  <i class="fab fa-youtube text-white"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <Footer />
  </>
)
