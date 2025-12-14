import { Navigation } from '../components/Navigation'
import { Footer } from '../components/Footer'

export const LMSPage = () => (
  <>
    <Navigation />
    
    <section class="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-primary-900 to-primary-900">
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-5xl md:text-6xl font-display font-bold text-white mb-6">
          Learning Management System
        </h1>
        <p class="text-xl text-white/90 max-w-3xl mx-auto mb-8">
          Designed to simplify training for organizations of all sizes. Flexible, scalable, and intuitive for employees, field workers, volunteers, or students.
        </p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-display font-bold text-gray-900 mb-6">What Makes It Different</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div class="text-center p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl">
            <i class="fas fa-language text-5xl text-primary-500 mb-4"></i>
            <h3 class="text-2xl font-bold text-gray-900 mb-3">Multilingual</h3>
            <p class="text-gray-600">Built for multilingual environments including English, Arabic, and more</p>
          </div>
          <div class="text-center p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl">
            <i class="fas fa-wifi text-5xl text-accent-500 mb-4"></i>
            <h3 class="text-2xl font-bold text-gray-900 mb-3">Low-Connectivity</h3>
            <p class="text-gray-600">Optimized for regions with limited internet access</p>
          </div>
          <div class="text-center p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl">
            <i class="fas fa-graduation-cap text-5xl text-accent-500 mb-4"></i>
            <h3 class="text-2xl font-bold text-gray-900 mb-3">Blended Learning</h3>
            <p class="text-gray-600">Supports both online and in-person training sessions</p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { title: 'Course Management', icon: 'fa-book', items: ['Create, edit, and schedule courses', 'Add videos, PDFs, presentations, quizzes', 'Set prerequisites and learning paths', 'Manage instructors and training groups'] },
            { title: 'Learner Portal', icon: 'fa-user-graduate', items: ['Personalized progress dashboard', 'Interactive quizzes and assignments', 'Discussion forums', 'Achievements and certificates'] },
            { title: 'Instructor Module', icon: 'fa-chalkboard-teacher', items: ['Upload content easily', 'Track learner performance', 'Create quizzes and question banks', 'Issue course announcements'] },
            { title: 'Admin Control Panel', icon: 'fa-cog', items: ['Manage users, roles, permissions', 'Create organizations and departments', 'Track KPIs and generate reports', 'Configure branding and certificates'] },
            { title: 'Certification Module', icon: 'fa-certificate', items: ['Auto-generate certificates', 'Custom certificate templates', 'Unique verification codes', 'Digital badge system'] },
            { title: 'Reports & Analytics', icon: 'fa-chart-bar', items: ['Track learner progress', 'Monitor course performance', 'Measure completion rates', 'Program impact dashboard'] }
          ].map((module) => (
            <div class="p-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl hover:shadow-xl transition-all duration-300">
              <div class="flex items-center mb-6">
                <div class="w-14 h-14 bg-gradient-to-br from-accent-500 to-accent-500 rounded-xl flex items-center justify-center mr-4">
                  <i class={`fas ${module.icon} text-white text-xl`}></i>
                </div>
                <h3 class="text-2xl font-bold text-gray-900">{module.title}</h3>
              </div>
              <ul class="space-y-2">
                {module.items.map((item) => (
                  <li class="flex items-start text-gray-600">
                    <i class="fas fa-check text-primary-500 mt-1 mr-3"></i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section class="py-20 bg-gradient-to-r from-primary-500 to-accent-500">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-4xl font-display font-bold text-white mb-6">
          Start Your LMS Journey
        </h2>
        <a href="/contact" class="inline-block px-10 py-5 bg-white text-primary-500 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
          Request LMS Demo <i class="fas fa-arrow-right ml-2"></i>
        </a>
      </div>
    </section>

    <Footer />
  </>
)
