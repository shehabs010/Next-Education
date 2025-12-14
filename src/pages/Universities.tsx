import { Navigation } from '../components/Navigation'
import { Footer } from '../components/Footer'

export const UniversitiesPage = () => (
  <>
    <Navigation />
    
    {/* Hero Section */}
    <section class="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-primary-900 to-primary-900 overflow-hidden">
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-20 left-10 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
        <div class="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
      </div>
      
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="inline-block mb-6 px-6 py-2 bg-white/20 text-white rounded-full text-sm font-semibold backdrop-blur-sm">
          <i class="fas fa-university mr-2"></i>University Management System
        </div>
        <h1 class="text-5xl md:text-6xl font-display font-bold text-white mb-6">
          University Management System (UMS)
        </h1>
        <p class="text-xl text-white/90 max-w-3xl mx-auto mb-8">
          A complete digital system that supports academic, administrative, and student processes across faculties. Adapts to each university's structure and integrates with existing portals.
        </p>
        <a href="/contact" class="inline-block px-8 py-4 bg-white text-primary-900 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300">
          Schedule Demo <i class="fas fa-arrow-right ml-2"></i>
        </a>
      </div>
    </section>

    {/* User Roles Section */}
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Students */}
        <div class="mb-20">
          <div class="flex items-center mb-8">
            <div class="w-16 h-16 bg-gradient-to-br from-neutral-500 to-primary-500 rounded-2xl flex items-center justify-center mr-4">
              <i class="fas fa-user-graduate text-white text-2xl"></i>
            </div>
            <div>
              <h2 class="text-4xl font-display font-bold text-gray-900">Students</h2>
              <p class="text-gray-600">A clear workspace for learning, schedules, and communication — supported by AI academic guidance.</p>
            </div>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: 'fa-calendar', title: 'View Timetables', desc: 'Access class schedules and academic calendar' },
              { icon: 'fa-book', title: 'Course Materials', desc: 'Download lectures, notes, and resources' },
              { icon: 'fa-file-upload', title: 'Submit Assignments', desc: 'Upload work and track submission status' },
              { icon: 'fa-clipboard-check', title: 'Track Attendance', desc: 'Monitor your attendance records' },
              { icon: 'fa-chart-bar', title: 'View Grades', desc: 'Check results and academic progress' },
              { icon: 'fa-credit-card', title: 'Make Payments', desc: 'Handle tuition and fees online' },
              { icon: 'fa-comments', title: 'Communicate', desc: 'Connect with faculty and peers' },
              { icon: 'fa-robot', title: 'Academic Advisor-GPT', desc: 'AI guidance for courses and study planning' }
            ].map((feature) => (
              <div class="p-6 bg-neutral-50 rounded-xl hover:shadow-lg transition-all duration-300">
                <i class={`fas ${feature.icon} text-3xl text-primary-500 mb-4`}></i>
                <h3 class="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p class="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Professors */}
        <div class="mb-20">
          <div class="flex items-center mb-8">
            <div class="w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mr-4">
              <i class="fas fa-chalkboard-teacher text-white text-2xl"></i>
            </div>
            <div>
              <h2 class="text-4xl font-display font-bold text-gray-900">Professors</h2>
              <p class="text-gray-600">Simple tools for teaching, grading, and class management — with AI support for content and assessment.</p>
            </div>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: 'fa-robot', title: 'Academic Advisor-GPT', desc: 'AI assistance for course planning' },
              { icon: 'fa-tasks', title: 'Manage Courses', desc: 'Create and organize course content' },
              { icon: 'fa-user-check', title: 'Take Attendance', desc: 'Quick and easy attendance tracking' },
              { icon: 'fa-upload', title: 'Upload Materials', desc: 'Share resources with students' },
              { icon: 'fa-pen', title: 'Grade Assignments', desc: 'Evaluate and provide feedback' },
              { icon: 'fa-comments', title: 'Student Communication', desc: 'Direct messaging and announcements' },
              { icon: 'fa-video', title: 'AI Video Creator', desc: 'Generate academic video content' },
              { icon: 'fa-search', title: 'AI Plagiarism Detector', desc: 'Check submissions for originality' }
            ].map((feature) => (
              <div class="p-6 bg-accent-50 rounded-xl hover:shadow-lg transition-all duration-300">
                <i class={`fas ${feature.icon} text-3xl text-accent-500 mb-4`}></i>
                <h3 class="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p class="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Admin */}
        <div class="mb-20">
          <div class="flex items-center mb-8">
            <div class="w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mr-4">
              <i class="fas fa-user-shield text-white text-2xl"></i>
            </div>
            <div>
              <h2 class="text-4xl font-display font-bold text-gray-900">University Admin</h2>
              <p class="text-gray-600">Central access to records, admissions, transactions, and academic configuration.</p>
            </div>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: 'fa-user-plus', title: 'Process Admissions', desc: 'Handle applications and enrollment' },
              { icon: 'fa-users', title: 'Manage Student Affairs', desc: 'Student records and services' },
              { icon: 'fa-dollar-sign', title: 'Track Payments', desc: 'Financial transactions and refunds' },
              { icon: 'fa-edit', title: 'Update Records', desc: 'Academic data management' },
              { icon: 'fa-cog', title: 'Configure Courses', desc: 'Set up course structures' },
              { icon: 'fa-life-ring', title: 'Support Users', desc: 'Help desk and user assistance' }
            ].map((feature) => (
              <div class="p-6 bg-accent-50 rounded-xl hover:shadow-lg transition-all duration-300">
                <i class={`fas ${feature.icon} text-3xl text-accent-500 mb-4`}></i>
                <h3 class="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p class="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Management */}
        <div>
          <div class="flex items-center mb-8">
            <div class="w-16 h-16 bg-gradient-to-br from-accent-500 to-primary-500 rounded-2xl flex items-center justify-center mr-4">
              <i class="fas fa-chart-line text-white text-2xl"></i>
            </div>
            <div>
              <h2 class="text-4xl font-display font-bold text-gray-900">University Management</h2>
              <p class="text-gray-600">High-level visibility across faculties and operations.</p>
            </div>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: 'fa-tachometer-alt', title: 'View Dashboards', desc: 'Real-time institutional overview' },
              { icon: 'fa-chart-pie', title: 'Advanced Analytics', desc: 'Deep insights into performance' },
              { icon: 'fa-signal', title: 'Performance Indicators', desc: 'KPIs and metrics tracking' },
              { icon: 'fa-exclamation-triangle', title: 'Dropout-Risk Insights', desc: 'Early warning system' },
              { icon: 'fa-clipboard-list', title: 'Review Metrics', desc: 'Academic and operational data' },
              { icon: 'fa-calendar-alt', title: 'Smart Schedule Generator', desc: 'AI-powered timetable creation' }
            ].map((feature) => (
              <div class="p-6 bg-accent-50 rounded-xl hover:shadow-lg transition-all duration-300">
                <i class={`fas ${feature.icon} text-3xl text-primary-500 mb-4`}></i>
                <h3 class="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p class="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* CTA Section */}
    <section class="py-20 bg-gradient-to-r from-primary-500 to-accent-500">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-4xl font-display font-bold text-white mb-6">
          Ready to Modernize Your University?
        </h2>
        <p class="text-xl text-white/90 mb-10">
          See how leading universities are transforming with EduHub Pro
        </p>
        <a href="/contact" class="inline-block px-10 py-5 bg-white text-primary-500 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
          Request University Demo <i class="fas fa-arrow-right ml-2"></i>
        </a>
      </div>
    </section>

    <Footer />
  </>
)
