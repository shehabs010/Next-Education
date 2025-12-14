import { jsxRenderer } from 'hono/jsx-renderer'

export const renderer = jsxRenderer(({ children, title, description, keywords, ogImage }) => {
  const pageTitle = title || 'EduHub Pro - Smart Education Management Platform'
  const pageDescription = description || 'Transform your educational institution with EduHub Pro. AI-powered platform for universities, schools, and nurseries. Smart learning, seamless management.'
  const pageKeywords = keywords || 'education management system, LMS, school management, university management, AI education, student portal, learning platform'
  const pageOgImage = ogImage || 'https://eduhub-pro.pages.dev/og-image.jpg'
  
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        {/* Primary Meta Tags */}
        <title>{pageTitle}</title>
        <meta name="title" content={pageTitle} />
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />
        <meta name="author" content="EduHub Pro" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://eduhub-pro.pages.dev/" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={pageOgImage} />
        
        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://eduhub-pro.pages.dev/" />
        <meta property="twitter:title" content={pageTitle} />
        <meta property="twitter:description" content={pageDescription} />
        <meta property="twitter:image" content={pageOgImage} />
        
        {/* Favicons */}
        <link rel="icon" type="image/x-icon" href="/static/favicon.ico" />
        <link rel="icon" type="image/png" sizes="16x16" href="/static/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/static/favicon-32x32.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/static/apple-touch-icon.png" />
        <link rel="manifest" href="/static/site.webmanifest" />
        <meta name="theme-color" content="#2A9D8F" />
        
        {/* Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
        
        {/* TailwindCSS */}
        <script src="https://cdn.tailwindcss.com"></script>
        <script dangerouslySetInnerHTML={{
          __html: `
            tailwind.config = {
              theme: {
                extend: {
                  fontFamily: {
                    sans: ['Inter', 'sans-serif'],
                    display: ['Space Grotesk', 'sans-serif'],
                  },
                  colors: {
                    primary: {
                      50: '#e6f2f1',
                      100: '#cce5e2',
                      200: '#99cbc5',
                      300: '#66b1a8',
                      400: '#33978b',
                      500: '#2A9D8F',
                      600: '#228177',
                      700: '#1a615f',
                      800: '#124147',
                      900: '#003049',
                    },
                    accent: {
                      50: '#f0fdfb',
                      100: '#e1fbf7',
                      200: '#c3f7ef',
                      300: '#a5f3e7',
                      400: '#87efdf',
                      500: '#7CD6C9',
                      600: '#63aba1',
                      700: '#4a8079',
                      800: '#315550',
                      900: '#182a28',
                    },
                    neutral: {
                      50: '#F5F5F5',
                      100: '#E5E5E5',
                      200: '#BABABA',
                      300: '#9E9E9E',
                      400: '#757575',
                      500: '#4A4A4A',
                      600: '#3D3D3D',
                      700: '#2D2D2D',
                      800: '#1F1F1F',
                      900: '#0F0F0F',
                    }
                  },
                  animation: {
                    'fade-in': 'fadeIn 0.6s ease-in-out',
                    'slide-up': 'slideUp 0.6s ease-out',
                    'slide-down': 'slideDown 0.6s ease-out',
                    'float': 'float 3s ease-in-out infinite',
                    'glow': 'glow 2s ease-in-out infinite',
                  },
                  keyframes: {
                    fadeIn: {
                      '0%': { opacity: '0' },
                      '100%': { opacity: '1' },
                    },
                    slideUp: {
                      '0%': { transform: 'translateY(30px)', opacity: '0' },
                      '100%': { transform: 'translateY(0)', opacity: '1' },
                    },
                    slideDown: {
                      '0%': { transform: 'translateY(-30px)', opacity: '0' },
                      '100%': { transform: 'translateY(0)', opacity: '1' },
                    },
                    float: {
                      '0%, 100%': { transform: 'translateY(0px)' },
                      '50%': { transform: 'translateY(-20px)' },
                    },
                    glow: {
                      '0%, 100%': { boxShadow: '0 0 20px rgba(14, 165, 233, 0.5)' },
                      '50%': { boxShadow: '0 0 40px rgba(14, 165, 233, 0.8)' },
                    }
                  }
                }
              }
            }
          `
        }} />
        
        {/* Font Awesome */}
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
        
        {/* Custom Styles */}
        <link href="/static/style.css" rel="stylesheet" />
        
        {/* Structured Data - Organization */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "EduHub Pro",
            "description": "Smart education management platform for universities, schools, and nurseries",
            "url": "https://eduhub-pro.pages.dev",
            "logo": "https://eduhub-pro.pages.dev/logo.png",
            "sameAs": [
              "https://linkedin.com/company/eduhubpro",
              "https://facebook.com/eduhubpro"
            ],
            "contactPoint": {
              "@type": "ContactPoint",
              "contactType": "Customer Service",
              "url": "https://eduhub-pro.pages.dev/contact"
            }
          })
        }} />
        
        {/* Structured Data - Software Application */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "EduHub Pro",
            "applicationCategory": "EducationalApplication",
            "operatingSystem": "Web",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "ratingCount": "150"
            }
          })
        }} />
      </head>
      <body class="font-sans antialiased bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
        {children}
        
        {/* Scripts */}
        <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"></script>
        <script src="/static/app.js"></script>
      </body>
    </html>
  )
})
