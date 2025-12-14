export const Footer = () => (
  <footer class="bg-gray-900 text-gray-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        {/* Brand */}
        <div>
          <div class="mb-4">
            <img src="/static/logo-square.png" alt="EduHub Pro" class="h-20 mb-3" />
          </div>
          <p class="text-sm text-gray-400 mb-4">
            Transform your educational institution with intelligent, AI-powered management solutions.
          </p>
          <div class="flex space-x-4">
            <a href="#" class="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-500 transition-colors">
              <i class="fab fa-linkedin"></i>
            </a>
            <a href="#" class="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-500 transition-colors">
              <i class="fab fa-facebook"></i>
            </a>
          </div>
        </div>

        {/* Solutions */}
        <div>
          <h3 class="text-white font-semibold mb-4">Solutions</h3>
          <ul class="space-y-2">
            <li><a href="/solutions/universities" class="text-sm hover:text-primary-400 transition-colors">Universities</a></li>
            <li><a href="/solutions/schools" class="text-sm hover:text-primary-400 transition-colors">Schools</a></li>
            <li><a href="/solutions/nurseries" class="text-sm hover:text-primary-400 transition-colors">Nurseries & Pre-K</a></li>
            <li><a href="/lms" class="text-sm hover:text-primary-400 transition-colors">Learning Management</a></li>
            <li><a href="/portfolio" class="text-sm hover:text-primary-400 transition-colors">Student Portfolio</a></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 class="text-white font-semibold mb-4">Company</h3>
          <ul class="space-y-2">
            <li><a href="/about" class="text-sm hover:text-accent-500 transition-colors">About Us</a></li>
            <li><a href="/contact" class="text-sm hover:text-accent-500 transition-colors">Contact</a></li>
            <li><a href="/videos" class="text-sm hover:text-accent-500 transition-colors">Videos</a></li>
          </ul>
        </div>


      </div>

      {/* Bottom Bar */}
      <div class="border-t border-gray-800 pt-8">
        <div class="text-center">
          <p class="text-sm text-gray-400">
            © 2024 EduHub Pro. All rights reserved. | 10 Years of Innovation in Education Technology
          </p>
        </div>
      </div>
    </div>
  </footer>
)
