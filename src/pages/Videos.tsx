import { Navigation } from '../components/Navigation'
import { Footer } from '../components/Footer'

export const VideosPage = () => (
  <>
    <Navigation />

    {/* Hero Section */}
    <section class="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-primary-900 to-primary-900">
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="inline-block mb-6 px-6 py-2 bg-white/20 text-white rounded-full text-sm font-semibold backdrop-blur-sm">
          <i class="fas fa-video mr-2"></i>Application Videos
        </div>
        <h1 class="text-5xl md:text-6xl font-display font-bold text-white mb-6">
          EduHub Pro Application Videos
        </h1>
      </div>
    </section>

    {/* Video Gallery */}
    <section class="py-20 bg-neutral-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Video Grid */}
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: 'Getting Started with EduHub Pro', duration: '5:30' },
            { title: 'Student Management Overview', duration: '8:15' },
            { title: 'Creating and Managing Courses', duration: '10:45' },
            { title: 'Attendance Tracking System', duration: '6:20' },
            { title: 'Grade Management Tutorial', duration: '7:50' },
            { title: 'Communication Tools Guide', duration: '9:10' },
            { title: 'Reports and Analytics Dashboard', duration: '12:30' },
            { title: 'Mobile App User Guide', duration: '5:45' },
            { title: 'Parent Portal Features', duration: '6:55' }
          ].map((video) => (
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              {/* Video Thumbnail */}
              <div class="relative bg-gradient-to-br from-primary-900 to-primary-500 aspect-video flex items-center justify-center group cursor-pointer">
                {/* Play Button */}
                <div class="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <i class="fas fa-play text-white text-3xl ml-1"></i>
                </div>
                {/* Duration Badge */}
                <div class="absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full text-white text-sm font-semibold">
                  {video.duration}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Coming Soon Notice */}
        <div class="mt-16 text-center p-12 bg-white rounded-2xl shadow-lg">
          <i class="fas fa-video text-5xl text-primary-500 mb-6"></i>
          <h3 class="text-3xl font-display font-bold text-neutral-700 mb-4">
            More Videos Coming Soon
          </h3>
          <p class="text-lg text-neutral-500 mb-8 max-w-2xl mx-auto">
            We're continuously creating new tutorial videos to help you get the most out of EduHub Pro. Check back regularly for updates!
          </p>
          <a href="/contact" class="inline-block px-8 py-4 bg-gradient-to-r from-primary-900 to-primary-500 text-white rounded-xl font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300">
            Request Custom Training <i class="fas fa-arrow-right ml-2"></i>
          </a>
        </div>
      </div>
    </section>

    <Footer />
  </>
)
