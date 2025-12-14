export const Navigation = () => (
  <nav class="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-20">
        {/* Logo */}
        <a href="/" class="flex items-center group">
          <img src="/static/logo-horizontal.png" alt="EduHub Pro" class="h-12 group-hover:scale-105 transition-transform duration-300" />
        </a>

        {/* Desktop Navigation */}
        <div class="hidden md:flex items-center space-x-8">
          <a href="/" class="text-neutral-700 hover:text-primary-500 transition-colors font-medium">Home</a>
          <div class="relative group">
            <button class="text-neutral-700 hover:text-primary-500 transition-colors font-medium flex items-center">
              Solutions <i class="fas fa-chevron-down ml-1 text-xs"></i>
            </button>
            <div class="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-2">
              <a href="/solutions/universities" class="block px-6 py-3 hover:bg-accent-50 transition-colors">
                <i class="fas fa-university text-primary-500 mr-3"></i>Universities
              </a>
              <a href="/solutions/schools" class="block px-6 py-3 hover:bg-accent-50 transition-colors">
                <i class="fas fa-school text-primary-500 mr-3"></i>Schools
              </a>
              <a href="/solutions/nurseries" class="block px-6 py-3 hover:bg-accent-50 transition-colors">
                <i class="fas fa-baby text-primary-500 mr-3"></i>Nurseries & Pre-K
              </a>
            </div>
          </div>
          <a href="/lms" class="text-neutral-700 hover:text-primary-500 transition-colors font-medium">LMS</a>
          <a href="/portfolio" class="text-neutral-700 hover:text-primary-500 transition-colors font-medium">Student Portfolio</a>
          <a href="/videos" class="text-neutral-700 hover:text-primary-500 transition-colors font-medium">Videos</a>
          <a href="/about" class="text-neutral-700 hover:text-primary-500 transition-colors font-medium">About</a>
          <a href="/contact" class="text-neutral-700 hover:text-primary-500 transition-colors font-medium">Contact</a>
        </div>

        {/* CTA Button */}
        <div class="hidden md:flex items-center space-x-4">
          <a href="/contact" class="px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300">
            Request Demo <i class="fas fa-arrow-right ml-2"></i>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button id="mobile-menu-btn" class="md:hidden text-gray-700 hover:text-primary-600">
          <i class="fas fa-bars text-2xl"></i>
        </button>
      </div>
    </div>

    {/* Mobile Menu */}
    <div id="mobile-menu" class="hidden md:hidden bg-white border-t border-gray-200">
      <div class="px-4 py-4 space-y-3">
        <a href="/" class="block py-2 text-neutral-700 hover:text-primary-500 transition-colors font-medium">Home</a>
        <div>
          <div class="text-neutral-700 font-medium py-2">Solutions</div>
          <div class="pl-4 space-y-2">
            <a href="/solutions/universities" class="block py-2 text-neutral-600 hover:text-primary-500 transition-colors">Universities</a>
            <a href="/solutions/schools" class="block py-2 text-neutral-600 hover:text-primary-500 transition-colors">Schools</a>
            <a href="/solutions/nurseries" class="block py-2 text-neutral-600 hover:text-primary-500 transition-colors">Nurseries & Pre-K</a>
          </div>
        </div>
        <a href="/lms" class="block py-2 text-neutral-700 hover:text-primary-500 transition-colors font-medium">LMS</a>
        <a href="/portfolio" class="block py-2 text-neutral-700 hover:text-primary-500 transition-colors font-medium">Student Portfolio</a>
        <a href="/videos" class="block py-2 text-neutral-700 hover:text-primary-500 transition-colors font-medium">Videos</a>
        <a href="/about" class="block py-2 text-neutral-700 hover:text-primary-500 transition-colors font-medium">About</a>
        <a href="/contact" class="block py-2 text-neutral-700 hover:text-primary-500 transition-colors font-medium">Contact</a>
        <a href="/contact" class="block mt-4 px-6 py-3 bg-gradient-to-r from-primary-900 to-primary-500 text-white rounded-xl font-semibold text-center">
          Request Demo
        </a>
      </div>
    </div>
  </nav>
)
