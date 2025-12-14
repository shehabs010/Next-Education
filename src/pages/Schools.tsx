import { Navigation } from '../components/Navigation'
import { Footer } from '../components/Footer'

export const SchoolsPage = () => (
  <>
    <Navigation />
    
    <section class="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-primary-900 to-primary-900">
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="inline-block mb-6 px-6 py-2 bg-white/20 text-white rounded-full text-sm font-semibold backdrop-blur-sm">
          <i class="fas fa-school mr-2"></i>School Management System
        </div>
        <h1 class="text-5xl md:text-6xl font-display font-bold text-white mb-6">
          School Management System (SMS)
        </h1>
        <p class="text-xl text-white/90 max-w-3xl mx-auto mb-8">
          A complete platform that connects teachers, students, parents, and administrators in one organized system. Integrates with existing portals and adapts to each school's workflow.
        </p>
        <a href="/contact" class="inline-block px-8 py-4 bg-white text-primary-900 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300">
          Schedule Demo <i class="fas fa-arrow-right ml-2"></i>
        </a>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div class="p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl">
            <div class="w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mb-6">
              <i class="fas fa-user-graduate text-white text-2xl"></i>
            </div>
            <h2 class="text-3xl font-display font-bold text-gray-900 mb-4">For Students</h2>
            <ul class="space-y-3">
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Access lessons and assignments</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>View timetables and schedules</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Track attendance records</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Check results and grades</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Communicate with teachers</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>AI Academic Advisor for study plans</span></li>
            </ul>
          </div>

          <div class="p-8 bg-gradient-to-br from-neutral-50 to-accent-50 rounded-2xl">
            <div class="w-16 h-16 bg-gradient-to-br from-neutral-500 to-primary-500 rounded-2xl flex items-center justify-center mb-6">
              <i class="fas fa-chalkboard-teacher text-white text-2xl"></i>
            </div>
            <h2 class="text-3xl font-display font-bold text-gray-900 mb-4">For Teachers</h2>
            <ul class="space-y-3">
              <li class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3"></i><span>Take attendance efficiently</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3"></i><span>Manage classes and sections</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3"></i><span>Upload assignments and materials</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3"></i><span>Grade student work quickly</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3"></i><span>Communicate with parents and students</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3"></i><span>AI Video Creator for learning content</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3"></i><span>AI Plagiarism Detector</span></li>
            </ul>
          </div>

          <div class="p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl">
            <div class="w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mb-6">
              <i class="fas fa-user-shield text-white text-2xl"></i>
            </div>
            <h2 class="text-3xl font-display font-bold text-gray-900 mb-4">For School Admin</h2>
            <ul class="space-y-3">
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Manage admissions process</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Oversee student affairs</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Follow up on payments and fees</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Configure classes and sections</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Manage school communication</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Smart Schedule Generator for timetables</span></li>
            </ul>
          </div>

          <div class="p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl">
            <div class="w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mb-6">
              <i class="fas fa-users text-white text-2xl"></i>
            </div>
            <h2 class="text-3xl font-display font-bold text-gray-900 mb-4">For Parents</h2>
            <ul class="space-y-3">
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>View child's progress and grades</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Track attendance in real-time</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Check school updates and announcements</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Communicate directly with teachers</span></li>
              <li class="flex items-start"><i class="fas fa-check-circle text-accent-500 mt-1 mr-3"></i><span>Make online payments securely</span></li>
            </ul>
          </div>
        </div>

        <div class="p-8 bg-gradient-to-r from-accent-50 to-accent-50 rounded-2xl">
          <div class="w-16 h-16 bg-gradient-to-br from-accent-500 to-primary-500 rounded-2xl flex items-center justify-center mb-6">
            <i class="fas fa-chart-line text-white text-2xl"></i>
          </div>
          <h2 class="text-3xl font-display font-bold text-gray-900 mb-4">For School Management</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3 text-xl"></i><span class="text-lg">View comprehensive dashboards</span></div>
            <div class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3 text-xl"></i><span class="text-lg">Use Advanced Analytics tools</span></div>
            <div class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3 text-xl"></i><span class="text-lg">Review performance insights</span></div>
            <div class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3 text-xl"></i><span class="text-lg">Track attendance patterns</span></div>
            <div class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3 text-xl"></i><span class="text-lg">Monitor school-wide activity</span></div>
            <div class="flex items-start"><i class="fas fa-check-circle text-primary-500 mt-1 mr-3 text-xl"></i><span class="text-lg">Access detailed reports</span></div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-20 bg-gradient-to-r from-accent-500 to-accent-500">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-4xl font-display font-bold text-white mb-6">
          Transform Your School Today
        </h2>
        <p class="text-xl text-white/90 mb-10">
          Join schools worldwide using EduHub Pro for better education management
        </p>
        <a href="/contact" class="inline-block px-10 py-5 bg-white text-accent-500 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
          Request School Demo <i class="fas fa-arrow-right ml-2"></i>
        </a>
      </div>
    </section>

    <Footer />
  </>
)
