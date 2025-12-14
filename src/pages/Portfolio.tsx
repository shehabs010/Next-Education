import { Navigation } from '../components/Navigation'
import { Footer } from '../components/Footer'

export const PortfolioPage = () => (
  <>
    <Navigation />
    
    <section class="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-primary-900 to-primary-900">
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-5xl md:text-6xl font-display font-bold text-white mb-6">
          Student Portfolio
        </h1>
        <p class="text-xl text-white/90 max-w-3xl mx-auto">
          A personalized digital space where learners showcase achievements, track progress, and build a comprehensive learning profile.
        </p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 class="text-4xl font-display font-bold text-gray-900 mb-6">Why the Student Portfolio Matters</h2>
            <p class="text-lg text-gray-600 mb-6">
              The portfolio bridges the gap between learning and real-world readiness. It helps students understand their growth, stay motivated, and present their competencies professionally.
            </p>
            <p class="text-lg text-gray-600">
              A key tool for career development and lifelong learning that empowers students to own their learning journey while giving instructors and employers clear insight into skills and accomplishments.
            </p>
          </div>
          <div class="bg-gradient-to-br from-accent-50 to-accent-50 p-8 rounded-2xl">
            <i class="fas fa-award text-6xl text-primary-500 mb-6"></i>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Empower Learning Journey</h3>
            <p class="text-gray-600">Track every milestone, celebrate every achievement, and build a professional learning profile that opens doors.</p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="p-8 bg-gradient-to-br from-neutral-50 to-accent-50 rounded-2xl">
            <div class="w-16 h-16 bg-gradient-to-br from-neutral-500 to-primary-500 rounded-2xl flex items-center justify-center mb-6">
              <i class="fas fa-chart-line text-white text-2xl"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Track Learning Progress</h3>
            <p class="text-gray-600 mb-4">View all completed courses, ongoing training, quiz scores, assignments, and certificates in one organized dashboard.</p>
            <ul class="space-y-2 text-gray-600">
              <li class="flex items-start"><i class="fas fa-check text-primary-500 mr-2 mt-1"></i>Course completion history</li>
              <li class="flex items-start"><i class="fas fa-check text-primary-500 mr-2 mt-1"></i>Performance analytics</li>
              <li class="flex items-start"><i class="fas fa-check text-primary-500 mr-2 mt-1"></i>Real-time progress tracking</li>
            </ul>
          </div>

          <div class="p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl">
            <div class="w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mb-6">
              <i class="fas fa-trophy text-white text-2xl"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Showcase Achievements</h3>
            <p class="text-gray-600 mb-4">Dedicated achievements wall highlighting your learning milestones.</p>
            <ul class="space-y-2 text-gray-600">
              <li class="flex items-start"><i class="fas fa-check text-accent-500 mr-2 mt-1"></i>Certificates and credentials</li>
              <li class="flex items-start"><i class="fas fa-check text-accent-500 mr-2 mt-1"></i>Badges and points</li>
              <li class="flex items-start"><i class="fas fa-check text-accent-500 mr-2 mt-1"></i>Participation records</li>
            </ul>
          </div>

          <div class="p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl">
            <div class="w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mb-6">
              <i class="fas fa-user-circle text-white text-2xl"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Professional Learning Profile</h3>
            <p class="text-gray-600 mb-4">Create a customizable profile showcasing your skills and competencies.</p>
            <ul class="space-y-2 text-gray-600">
              <li class="flex items-start"><i class="fas fa-check text-accent-500 mr-2 mt-1"></i>Personal information</li>
              <li class="flex items-start"><i class="fas fa-check text-accent-500 mr-2 mt-1"></i>Skills and competencies gained</li>
              <li class="flex items-start"><i class="fas fa-check text-accent-500 mr-2 mt-1"></i>Training history</li>
              <li class="flex items-start"><i class="fas fa-check text-accent-500 mr-2 mt-1"></i>Uploaded projects</li>
            </ul>
          </div>

          <div class="p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl">
            <div class="w-16 h-16 bg-gradient-to-br from-accent-500 to-primary-500 rounded-2xl flex items-center justify-center mb-6">
              <i class="fas fa-share-alt text-white text-2xl"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Download and Share</h3>
            <p class="text-gray-600 mb-4">Export and share your portfolio with employers, schools, or training centers.</p>
            <ul class="space-y-2 text-gray-600">
              <li class="flex items-start"><i class="fas fa-check text-primary-500 mr-2 mt-1"></i>Certificate downloads</li>
              <li class="flex items-start"><i class="fas fa-check text-primary-500 mr-2 mt-1"></i>Portfolio summary export</li>
              <li class="flex items-start"><i class="fas fa-check text-primary-500 mr-2 mt-1"></i>Verification system</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="py-20 bg-gradient-to-r from-primary-500 to-primary-500">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-4xl font-display font-bold text-white mb-6">
          Build Your Learning Legacy
        </h2>
        <a href="/contact" class="inline-block px-10 py-5 bg-white text-primary-500 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
          Get Started Today <i class="fas fa-arrow-right ml-2"></i>
        </a>
      </div>
    </section>

    <Footer />
  </>
)
