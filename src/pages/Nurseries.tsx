import { Navigation } from '../components/Navigation'
import { Footer } from '../components/Footer'

export const NurseriesPage = () => (
  <>
    <Navigation />
    
    <section class="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-primary-900 to-primary-900">
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="inline-block mb-6 px-6 py-2 bg-white/20 text-white rounded-full text-sm font-semibold backdrop-blur-sm">
          <i class="fas fa-baby mr-2"></i>Preschool System
        </div>
        <h1 class="text-5xl md:text-6xl font-display font-bold text-white mb-6">
          Nurseries & Pre-K System
        </h1>
        <p class="text-xl text-white/90 max-w-3xl mx-auto mb-8">
          A tailored system for nurseries and early-learning centers managing daily routines, activities, communication, and safety with AI-powered insights.
        </p>
        <a href="/contact" class="inline-block px-8 py-4 bg-white text-primary-900 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300">
          Schedule Demo <i class="fas fa-arrow-right ml-2"></i>
        </a>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div class="p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl">
            <div class="w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mb-6">
              <i class="fas fa-chalkboard-teacher text-white text-2xl"></i>
            </div>
            <h2 class="text-3xl font-display font-bold text-gray-900 mb-6">For Teachers</h2>
            <ul class="space-y-4">
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Take daily attendance</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Update daily timelines and activities</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Log meals, naps, and milestones</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Submit incident or medication forms</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Share photos and updates with parents</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Manage classroom operations</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>AI Video Creator (early-learning mode)</span></li>
            </ul>
          </div>

          <div class="p-8 bg-gradient-to-br from-neutral-50 to-accent-50 rounded-2xl">
            <div class="w-16 h-16 bg-gradient-to-br from-neutral-500 to-primary-500 rounded-2xl flex items-center justify-center mb-6">
              <i class="fas fa-users text-white text-2xl"></i>
            </div>
            <h2 class="text-3xl font-display font-bold text-gray-900 mb-6">For Parents</h2>
            <ul class="space-y-4">
              <li class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3"></i><span>See real-time daily updates</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3"></i><span>View activities and photos instantly</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3"></i><span>Receive push notifications</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3"></i><span>Follow events and calendars</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3"></i><span>Communicate directly with teachers</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3"></i><span>Track child's development milestones</span></li>
            </ul>
          </div>

          <div class="p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl">
            <div class="w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mb-6">
              <i class="fas fa-user-shield text-white text-2xl"></i>
            </div>
            <h2 class="text-3xl font-display font-bold text-gray-900 mb-6">For Administration</h2>
            <ul class="space-y-4">
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Manage admissions and enrollment</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Handle payments and refunds</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Configure classes and age groups</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Oversee teacher management</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Manage supplies and resources</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Set yearly themes and calendars</span></li>
            </ul>
          </div>

          <div class="p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl">
            <div class="w-16 h-16 bg-gradient-to-br from-accent-500 to-primary-500 rounded-2xl flex items-center justify-center mb-6">
              <i class="fas fa-chart-line text-white text-2xl"></i>
            </div>
            <h2 class="text-3xl font-display font-bold text-gray-900 mb-6">For Management</h2>
            <ul class="space-y-4">
              <li class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3"></i><span>View center performance dashboards</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3"></i><span>Use Advanced Analytics</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3"></i><span>Track daily and yearly progress</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3"></i><span>Smart Schedule Generator (preschool mode)</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3"></i><span>Monitor incidents and safety</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3"></i><span>Access detailed operational reports</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="py-20 bg-gradient-to-r from-accent-500 to-accent-500">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-4xl font-display font-bold text-white mb-6">
          Nurture Young Minds Better
        </h2>
        <p class="text-xl text-white/90 mb-10">
          Give your preschool the tools to provide exceptional early learning care
        </p>
        <a href="/contact" class="inline-block px-10 py-5 bg-white text-accent-500 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
          Request Nursery Demo <i class="fas fa-arrow-right ml-2"></i>
        </a>
      </div>
    </section>

    <Footer />
  </>
)
