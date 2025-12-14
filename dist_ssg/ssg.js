import { toSSG } from "hono/ssg";
import fs, { cp } from "node:fs/promises";
import { jsxs, jsx, Fragment } from "hono/jsx/jsx-runtime";
import { Hono } from "hono";
import { jsxRenderer } from "hono/jsx-renderer";
const renderer = jsxRenderer(({ children, title, description, keywords, ogImage }) => {
  const pageTitle = title || "EduHub Pro - Smart Education Management Platform";
  const pageDescription = description || "Transform your educational institution with EduHub Pro. AI-powered platform for universities, schools, and nurseries. Smart learning, seamless management.";
  const pageKeywords = keywords || "education management system, LMS, school management, university management, AI education, student portal, learning platform";
  const pageOgImage = ogImage || "https://eduhub-pro.pages.dev/og-image.jpg";
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsxs("head", { children: [
      /* @__PURE__ */ jsx("meta", { charset: "UTF-8" }),
      /* @__PURE__ */ jsx("meta", { name: "viewport", content: "width=device-width, initial-scale=1.0" }),
      /* @__PURE__ */ jsx("title", { children: pageTitle }),
      /* @__PURE__ */ jsx("meta", { name: "title", content: pageTitle }),
      /* @__PURE__ */ jsx("meta", { name: "description", content: pageDescription }),
      /* @__PURE__ */ jsx("meta", { name: "keywords", content: pageKeywords }),
      /* @__PURE__ */ jsx("meta", { name: "author", content: "EduHub Pro" }),
      /* @__PURE__ */ jsx("meta", { name: "robots", content: "index, follow" }),
      /* @__PURE__ */ jsx("meta", { name: "language", content: "English" }),
      /* @__PURE__ */ jsx("meta", { property: "og:type", content: "website" }),
      /* @__PURE__ */ jsx("meta", { property: "og:url", content: "https://eduhub-pro.pages.dev/" }),
      /* @__PURE__ */ jsx("meta", { property: "og:title", content: pageTitle }),
      /* @__PURE__ */ jsx("meta", { property: "og:description", content: pageDescription }),
      /* @__PURE__ */ jsx("meta", { property: "og:image", content: pageOgImage }),
      /* @__PURE__ */ jsx("meta", { property: "twitter:card", content: "summary_large_image" }),
      /* @__PURE__ */ jsx("meta", { property: "twitter:url", content: "https://eduhub-pro.pages.dev/" }),
      /* @__PURE__ */ jsx("meta", { property: "twitter:title", content: pageTitle }),
      /* @__PURE__ */ jsx("meta", { property: "twitter:description", content: pageDescription }),
      /* @__PURE__ */ jsx("meta", { property: "twitter:image", content: pageOgImage }),
      /* @__PURE__ */ jsx("link", { rel: "icon", type: "image/x-icon", href: "/static/favicon.ico" }),
      /* @__PURE__ */ jsx("link", { rel: "icon", type: "image/png", sizes: "16x16", href: "/static/favicon-16x16.png" }),
      /* @__PURE__ */ jsx("link", { rel: "icon", type: "image/png", sizes: "32x32", href: "/static/favicon-32x32.png" }),
      /* @__PURE__ */ jsx("link", { rel: "apple-touch-icon", sizes: "180x180", href: "/static/apple-touch-icon.png" }),
      /* @__PURE__ */ jsx("link", { rel: "manifest", href: "/static/site.webmanifest" }),
      /* @__PURE__ */ jsx("meta", { name: "theme-color", content: "#2A9D8F" }),
      /* @__PURE__ */ jsx("link", { rel: "preconnect", href: "https://fonts.googleapis.com" }),
      /* @__PURE__ */ jsx("link", { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: true }),
      /* @__PURE__ */ jsx("link", { href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap", rel: "stylesheet" }),
      /* @__PURE__ */ jsx("script", { src: "https://cdn.tailwindcss.com" }),
      /* @__PURE__ */ jsx("script", { dangerouslySetInnerHTML: {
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
      } }),
      /* @__PURE__ */ jsx("link", { href: "https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css", rel: "stylesheet" }),
      /* @__PURE__ */ jsx("link", { href: "/static/style.css", rel: "stylesheet" }),
      /* @__PURE__ */ jsx("script", { type: "application/ld+json", dangerouslySetInnerHTML: {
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
      } }),
      /* @__PURE__ */ jsx("script", { type: "application/ld+json", dangerouslySetInnerHTML: {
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
      } })
    ] }),
    /* @__PURE__ */ jsxs("body", { class: "font-sans antialiased bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50", children: [
      children,
      /* @__PURE__ */ jsx("script", { src: "https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js" }),
      /* @__PURE__ */ jsx("script", { src: "/static/app.js" })
    ] })
  ] });
});
const Navigation = () => /* @__PURE__ */ jsxs("nav", { class: "fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm", children: [
  /* @__PURE__ */ jsx("div", { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxs("div", { class: "flex justify-between items-center h-20", children: [
    /* @__PURE__ */ jsx("a", { href: "/", class: "flex items-center group", children: /* @__PURE__ */ jsx("img", { src: "/static/logo-horizontal.png", alt: "EduHub Pro", class: "h-12 group-hover:scale-105 transition-transform duration-300" }) }),
    /* @__PURE__ */ jsxs("div", { class: "hidden md:flex items-center space-x-8", children: [
      /* @__PURE__ */ jsx("a", { href: "/", class: "text-neutral-700 hover:text-primary-500 transition-colors font-medium", children: "Home" }),
      /* @__PURE__ */ jsxs("div", { class: "relative group", children: [
        /* @__PURE__ */ jsxs("button", { class: "text-neutral-700 hover:text-primary-500 transition-colors font-medium flex items-center", children: [
          "Solutions ",
          /* @__PURE__ */ jsx("i", { class: "fas fa-chevron-down ml-1 text-xs" })
        ] }),
        /* @__PURE__ */ jsxs("div", { class: "absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-2", children: [
          /* @__PURE__ */ jsxs("a", { href: "/solutions/universities", class: "block px-6 py-3 hover:bg-accent-50 transition-colors", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-university text-primary-500 mr-3" }),
            "Universities"
          ] }),
          /* @__PURE__ */ jsxs("a", { href: "/solutions/schools", class: "block px-6 py-3 hover:bg-accent-50 transition-colors", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-school text-primary-500 mr-3" }),
            "Schools"
          ] }),
          /* @__PURE__ */ jsxs("a", { href: "/solutions/nurseries", class: "block px-6 py-3 hover:bg-accent-50 transition-colors", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-baby text-primary-500 mr-3" }),
            "Nurseries & Pre-K"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("a", { href: "/lms", class: "text-neutral-700 hover:text-primary-500 transition-colors font-medium", children: "LMS" }),
      /* @__PURE__ */ jsx("a", { href: "/portfolio", class: "text-neutral-700 hover:text-primary-500 transition-colors font-medium", children: "Student Portfolio" }),
      /* @__PURE__ */ jsx("a", { href: "/videos", class: "text-neutral-700 hover:text-primary-500 transition-colors font-medium", children: "Videos" }),
      /* @__PURE__ */ jsx("a", { href: "/about", class: "text-neutral-700 hover:text-primary-500 transition-colors font-medium", children: "About" }),
      /* @__PURE__ */ jsx("a", { href: "/contact", class: "text-neutral-700 hover:text-primary-500 transition-colors font-medium", children: "Contact" })
    ] }),
    /* @__PURE__ */ jsx("div", { class: "hidden md:flex items-center space-x-4", children: /* @__PURE__ */ jsxs("a", { href: "/contact", class: "px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300", children: [
      "Request Demo ",
      /* @__PURE__ */ jsx("i", { class: "fas fa-arrow-right ml-2" })
    ] }) }),
    /* @__PURE__ */ jsx("button", { id: "mobile-menu-btn", class: "md:hidden text-gray-700 hover:text-primary-600", children: /* @__PURE__ */ jsx("i", { class: "fas fa-bars text-2xl" }) })
  ] }) }),
  /* @__PURE__ */ jsx("div", { id: "mobile-menu", class: "hidden md:hidden bg-white border-t border-gray-200", children: /* @__PURE__ */ jsxs("div", { class: "px-4 py-4 space-y-3", children: [
    /* @__PURE__ */ jsx("a", { href: "/", class: "block py-2 text-neutral-700 hover:text-primary-500 transition-colors font-medium", children: "Home" }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("div", { class: "text-neutral-700 font-medium py-2", children: "Solutions" }),
      /* @__PURE__ */ jsxs("div", { class: "pl-4 space-y-2", children: [
        /* @__PURE__ */ jsx("a", { href: "/solutions/universities", class: "block py-2 text-neutral-600 hover:text-primary-500 transition-colors", children: "Universities" }),
        /* @__PURE__ */ jsx("a", { href: "/solutions/schools", class: "block py-2 text-neutral-600 hover:text-primary-500 transition-colors", children: "Schools" }),
        /* @__PURE__ */ jsx("a", { href: "/solutions/nurseries", class: "block py-2 text-neutral-600 hover:text-primary-500 transition-colors", children: "Nurseries & Pre-K" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("a", { href: "/lms", class: "block py-2 text-neutral-700 hover:text-primary-500 transition-colors font-medium", children: "LMS" }),
    /* @__PURE__ */ jsx("a", { href: "/portfolio", class: "block py-2 text-neutral-700 hover:text-primary-500 transition-colors font-medium", children: "Student Portfolio" }),
    /* @__PURE__ */ jsx("a", { href: "/videos", class: "block py-2 text-neutral-700 hover:text-primary-500 transition-colors font-medium", children: "Videos" }),
    /* @__PURE__ */ jsx("a", { href: "/about", class: "block py-2 text-neutral-700 hover:text-primary-500 transition-colors font-medium", children: "About" }),
    /* @__PURE__ */ jsx("a", { href: "/contact", class: "block py-2 text-neutral-700 hover:text-primary-500 transition-colors font-medium", children: "Contact" }),
    /* @__PURE__ */ jsx("a", { href: "/contact", class: "block mt-4 px-6 py-3 bg-gradient-to-r from-primary-900 to-primary-500 text-white rounded-xl font-semibold text-center", children: "Request Demo" })
  ] }) })
] });
const Footer = () => /* @__PURE__ */ jsx("footer", { class: "bg-gray-900 text-gray-300", children: /* @__PURE__ */ jsxs("div", { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12", children: [
  /* @__PURE__ */ jsxs("div", { class: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("div", { class: "mb-4", children: /* @__PURE__ */ jsx("img", { src: "/static/logo-square.png", alt: "EduHub Pro", class: "h-20 mb-3" }) }),
      /* @__PURE__ */ jsx("p", { class: "text-sm text-gray-400 mb-4", children: "Transform your educational institution with intelligent, AI-powered management solutions." }),
      /* @__PURE__ */ jsxs("div", { class: "flex space-x-4", children: [
        /* @__PURE__ */ jsx("a", { href: "#", class: "w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-500 transition-colors", children: /* @__PURE__ */ jsx("i", { class: "fab fa-linkedin" }) }),
        /* @__PURE__ */ jsx("a", { href: "#", class: "w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-500 transition-colors", children: /* @__PURE__ */ jsx("i", { class: "fab fa-facebook" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h3", { class: "text-white font-semibold mb-4", children: "Solutions" }),
      /* @__PURE__ */ jsxs("ul", { class: "space-y-2", children: [
        /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/solutions/universities", class: "text-sm hover:text-primary-400 transition-colors", children: "Universities" }) }),
        /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/solutions/schools", class: "text-sm hover:text-primary-400 transition-colors", children: "Schools" }) }),
        /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/solutions/nurseries", class: "text-sm hover:text-primary-400 transition-colors", children: "Nurseries & Pre-K" }) }),
        /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/lms", class: "text-sm hover:text-primary-400 transition-colors", children: "Learning Management" }) }),
        /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/portfolio", class: "text-sm hover:text-primary-400 transition-colors", children: "Student Portfolio" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h3", { class: "text-white font-semibold mb-4", children: "Company" }),
      /* @__PURE__ */ jsxs("ul", { class: "space-y-2", children: [
        /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/about", class: "text-sm hover:text-accent-500 transition-colors", children: "About Us" }) }),
        /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/contact", class: "text-sm hover:text-accent-500 transition-colors", children: "Contact" }) }),
        /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "/videos", class: "text-sm hover:text-accent-500 transition-colors", children: "Videos" }) })
      ] })
    ] })
  ] }),
  /* @__PURE__ */ jsx("div", { class: "border-t border-gray-800 pt-8", children: /* @__PURE__ */ jsx("div", { class: "text-center", children: /* @__PURE__ */ jsx("p", { class: "text-sm text-gray-400", children: "© 2024 EduHub Pro. All rights reserved. | 10 Years of Innovation in Education Technology" }) }) })
] }) });
const HomePage = () => /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx(Navigation, {}),
  /* @__PURE__ */ jsxs("section", { class: "relative min-h-screen flex items-center justify-center overflow-hidden pt-20", children: [
    /* @__PURE__ */ jsxs("div", { class: "absolute inset-0 z-0", children: [
      /* @__PURE__ */ jsx("div", { class: "absolute top-20 left-10 w-72 h-72 bg-primary-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float" }),
      /* @__PURE__ */ jsx("div", { class: "absolute top-40 right-20 w-72 h-72 bg-accent-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float", style: "animation-delay: 1s" }),
      /* @__PURE__ */ jsx("div", { class: "absolute bottom-20 left-1/2 w-72 h-72 bg-accent-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float", style: "animation-delay: 2s" })
    ] }),
    /* @__PURE__ */ jsxs("div", { class: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center", children: [
      /* @__PURE__ */ jsx("div", { class: "animate-slide-down", children: /* @__PURE__ */ jsxs("div", { class: "inline-block mb-4 px-6 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold", children: [
        /* @__PURE__ */ jsx("i", { class: "fas fa-sparkles mr-2" }),
        "Introducing EduHub Pro"
      ] }) }),
      /* @__PURE__ */ jsx("h1", { class: "text-5xl md:text-7xl font-display font-bold mb-8 animate-slide-up", style: "color: #003049;", children: "Smarter. Sharper. Stronger." }),
      /* @__PURE__ */ jsx("p", { class: "text-2xl md:text-3xl font-semibold text-neutral-700 mb-6 max-w-4xl mx-auto animate-fade-in leading-relaxed", style: "animation-delay: 0.2s", children: "Your one-stop platform for managing your educational institution." }),
      /* @__PURE__ */ jsx("p", { class: "text-xl md:text-2xl text-neutral-500 mb-10 max-w-3xl mx-auto animate-fade-in leading-relaxed", style: "animation-delay: 0.3s", children: "A new experience built around speed, clarity, and intelligent tools. Designed to support every type of educational institution — powered by meaningful AI." }),
      /* @__PURE__ */ jsxs("div", { class: "flex flex-col sm:flex-row gap-4 justify-center animate-fade-in", style: "animation-delay: 0.4s", children: [
        /* @__PURE__ */ jsxs("a", { href: "/contact", class: "px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-rocket mr-2" }),
          "Explore Our Solutions"
        ] }),
        /* @__PURE__ */ jsxs("a", { href: "#demo", class: "px-8 py-4 bg-white text-gray-700 border-2 border-gray-300 rounded-xl font-semibold text-lg hover:border-primary-500 hover:text-primary-600 transition-all duration-300", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-play-circle mr-2" }),
          "Watch Demo"
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 animate-fade-in", style: "animation-delay: 0.5s", children: [
        /* @__PURE__ */ jsxs("div", { class: "text-center", children: [
          /* @__PURE__ */ jsx("div", { class: "text-4xl font-bold text-primary-600 mb-2", children: "10+" }),
          /* @__PURE__ */ jsx("div", { class: "text-gray-600", children: "Years Experience" })
        ] }),
        /* @__PURE__ */ jsxs("div", { class: "text-center", children: [
          /* @__PURE__ */ jsx("div", { class: "text-4xl font-bold text-primary-600 mb-2", children: "500+" }),
          /* @__PURE__ */ jsx("div", { class: "text-gray-600", children: "Institutions" })
        ] }),
        /* @__PURE__ */ jsxs("div", { class: "text-center", children: [
          /* @__PURE__ */ jsx("div", { class: "text-4xl font-bold text-primary-600 mb-2", children: "100K+" }),
          /* @__PURE__ */ jsx("div", { class: "text-gray-600", children: "Active Users" })
        ] }),
        /* @__PURE__ */ jsxs("div", { class: "text-center", children: [
          /* @__PURE__ */ jsx("div", { class: "text-4xl font-bold text-primary-600 mb-2", children: "99.9%" }),
          /* @__PURE__ */ jsx("div", { class: "text-gray-600", children: "Uptime" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { class: "absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce", children: /* @__PURE__ */ jsx("i", { class: "fas fa-chevron-down text-primary-600 text-2xl" }) })
  ] }),
  /* @__PURE__ */ jsx("section", { class: "py-20 bg-white", children: /* @__PURE__ */ jsxs("div", { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxs("div", { class: "text-center mb-16", children: [
      /* @__PURE__ */ jsx("h2", { class: "text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6", children: "What We Do" }),
      /* @__PURE__ */ jsx("p", { class: "text-xl text-gray-600 max-w-3xl mx-auto", children: "Smarter digital systems for education. EduHub Pro is an all-in-one platform that brings learning, communication, and daily operations into one connected, AI-enhanced system." })
    ] }),
    /* @__PURE__ */ jsxs("div", { class: "grid grid-cols-1 md:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxs("div", { class: "group p-8 bg-gradient-to-br from-neutral-50 to-accent-50 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2", children: [
        /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-900 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300", children: /* @__PURE__ */ jsx("i", { class: "fas fa-university text-white text-2xl" }) }),
        /* @__PURE__ */ jsx("h3", { class: "text-2xl font-bold text-neutral-700 mb-4", children: "Universities" }),
        /* @__PURE__ */ jsx("p", { class: "text-neutral-500 mb-4", children: "Complete University Management System (UMS) supporting academic, administrative, and student processes across faculties." }),
        /* @__PURE__ */ jsxs("a", { href: "/solutions/universities", class: "text-primary-500 font-semibold hover:text-primary-900 transition-colors", children: [
          "Learn More ",
          /* @__PURE__ */ jsx("i", { class: "fas fa-arrow-right ml-2" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "group p-8 bg-gradient-to-br from-accent-50 to-neutral-50 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2", children: [
        /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-accent-500 to-primary-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300", children: /* @__PURE__ */ jsx("i", { class: "fas fa-school text-white text-2xl" }) }),
        /* @__PURE__ */ jsx("h3", { class: "text-2xl font-bold text-neutral-700 mb-4", children: "Schools" }),
        /* @__PURE__ */ jsx("p", { class: "text-neutral-500 mb-4", children: "Comprehensive School Management System (SMS) connecting teachers, students, parents, and administrators seamlessly." }),
        /* @__PURE__ */ jsxs("a", { href: "/solutions/schools", class: "text-accent-500 font-semibold hover:text-primary-500 transition-colors", children: [
          "Learn More ",
          /* @__PURE__ */ jsx("i", { class: "fas fa-arrow-right ml-2" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "group p-8 bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2", children: [
        /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-primary-900 to-accent-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300", children: /* @__PURE__ */ jsx("i", { class: "fas fa-baby text-white text-2xl" }) }),
        /* @__PURE__ */ jsx("h3", { class: "text-2xl font-bold text-neutral-700 mb-4", children: "Nurseries & Pre-K" }),
        /* @__PURE__ */ jsx("p", { class: "text-neutral-500 mb-4", children: "Specialized Preschool System managing daily routines, activities, communication, and safety for early learning centers." }),
        /* @__PURE__ */ jsxs("a", { href: "/solutions/nurseries", class: "text-primary-900 font-semibold hover:text-primary-500 transition-colors", children: [
          "Learn More ",
          /* @__PURE__ */ jsx("i", { class: "fas fa-arrow-right ml-2" })
        ] })
      ] })
    ] })
  ] }) }),
  /* @__PURE__ */ jsx("section", { class: "py-20 bg-gradient-to-br from-neutral-50 to-accent-50", children: /* @__PURE__ */ jsxs("div", { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxs("div", { class: "text-center mb-16", children: [
      /* @__PURE__ */ jsx("h2", { class: "text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6", children: "What EduHub Pro Offers" }),
      /* @__PURE__ */ jsx("p", { class: "text-xl text-gray-600", children: "Comprehensive tools powered by intelligent AI" })
    ] }),
    /* @__PURE__ */ jsx("div", { class: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8", children: [
      { icon: "fa-user-graduate", title: "Admissions & Student Affairs", desc: "Streamlined applications, records, and student follow-up — powered by smart insights." },
      { icon: "fa-brain", title: "Smart Learning & AI-Powered LMS", desc: "Lessons, assignments, and progress tracking with intelligent support." },
      { icon: "fa-calendar-check", title: "Attendance & Class Management", desc: "Organized attendance, schedules, and classrooms — optimized with AI scheduling." },
      { icon: "fa-comments", title: "Communication Hub", desc: "Instant messages, updates, and announcements — supported by 24/7 AI assistance." },
      { icon: "fa-dollar-sign", title: "Payments & Financial Follow-Up", desc: "Clear, simple management of fees, refunds, and transactions." },
      { icon: "fa-shield-alt", title: "Academic Integrity Tools", desc: "AI Plagiarism Detector and AI Proctor for fair, secure assessments." },
      { icon: "fa-chart-line", title: "Data & Performance Analytics", desc: "Actionable insights for leadership through advanced analytics." },
      { icon: "fa-robot", title: "24/7 AI Assistant", desc: "Intelligent chatbot providing instant support and guidance." },
      { icon: "fa-video", title: "AI Video Creator", desc: "Generate educational content with AI-powered video creation tools." }
    ].map((feature, i) => /* @__PURE__ */ jsxs("div", { class: "p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1", style: `animation-delay: ${i * 0.1}s`, children: [
      /* @__PURE__ */ jsx("div", { class: "w-14 h-14 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center mb-4", children: /* @__PURE__ */ jsx("i", { class: `fas ${feature.icon} text-white text-xl` }) }),
      /* @__PURE__ */ jsx("h3", { class: "text-xl font-bold text-gray-900 mb-3", children: feature.title }),
      /* @__PURE__ */ jsx("p", { class: "text-gray-600", children: feature.desc })
    ] })) })
  ] }) }),
  /* @__PURE__ */ jsx("section", { class: "py-20 bg-white", children: /* @__PURE__ */ jsxs("div", { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsx("div", { class: "text-center mb-16", children: /* @__PURE__ */ jsx("h2", { class: "text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6", children: "Why Institutions Choose EduHub Pro" }) }),
    /* @__PURE__ */ jsx("div", { class: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6", children: [
      { icon: "fa-headset", text: "24/7 Technical Support" },
      { icon: "fa-chalkboard-teacher", text: "Hands-on Training" },
      { icon: "fa-rocket", text: "Fast Onboarding" },
      { icon: "fa-robot", text: "AI That Simplifies" },
      { icon: "fa-building", text: "All Institution Types" },
      { icon: "fa-globe", text: "Trusted Worldwide" }
    ].map((item) => /* @__PURE__ */ jsxs("div", { class: "text-center p-6 bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl hover:shadow-lg transition-all duration-300", children: [
      /* @__PURE__ */ jsx("i", { class: `fas ${item.icon} text-4xl text-primary-600 mb-4` }),
      /* @__PURE__ */ jsx("p", { class: "text-gray-900 font-semibold", children: item.text })
    ] })) })
  ] }) }),
  /* @__PURE__ */ jsx("section", { class: "py-20 bg-gradient-to-r from-primary-600 to-accent-600", children: /* @__PURE__ */ jsxs("div", { class: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
    /* @__PURE__ */ jsx("h2", { class: "text-4xl md:text-5xl font-display font-bold text-white mb-6", children: "Ready to Transform Your Institution?" }),
    /* @__PURE__ */ jsx("p", { class: "text-xl text-white/90 mb-10", children: "Join hundreds of institutions already using EduHub Pro to revolutionize education management" }),
    /* @__PURE__ */ jsxs("a", { href: "/contact", class: "inline-block px-10 py-5 bg-white text-primary-600 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300", children: [
      "Request a Demo ",
      /* @__PURE__ */ jsx("i", { class: "fas fa-arrow-right ml-2" })
    ] })
  ] }) }),
  /* @__PURE__ */ jsx(Footer, {})
] });
const UniversitiesPage = () => /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx(Navigation, {}),
  /* @__PURE__ */ jsxs("section", { class: "relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-primary-900 to-primary-900 overflow-hidden", children: [
    /* @__PURE__ */ jsxs("div", { class: "absolute inset-0 opacity-10", children: [
      /* @__PURE__ */ jsx("div", { class: "absolute top-20 left-10 w-96 h-96 bg-white rounded-full filter blur-3xl" }),
      /* @__PURE__ */ jsx("div", { class: "absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full filter blur-3xl" })
    ] }),
    /* @__PURE__ */ jsxs("div", { class: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
      /* @__PURE__ */ jsxs("div", { class: "inline-block mb-6 px-6 py-2 bg-white/20 text-white rounded-full text-sm font-semibold backdrop-blur-sm", children: [
        /* @__PURE__ */ jsx("i", { class: "fas fa-university mr-2" }),
        "University Management System"
      ] }),
      /* @__PURE__ */ jsx("h1", { class: "text-5xl md:text-6xl font-display font-bold text-white mb-6", children: "University Management System (UMS)" }),
      /* @__PURE__ */ jsx("p", { class: "text-xl text-white/90 max-w-3xl mx-auto mb-8", children: "A complete digital system that supports academic, administrative, and student processes across faculties. Adapts to each university's structure and integrates with existing portals." }),
      /* @__PURE__ */ jsxs("a", { href: "/contact", class: "inline-block px-8 py-4 bg-white text-primary-900 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300", children: [
        "Schedule Demo ",
        /* @__PURE__ */ jsx("i", { class: "fas fa-arrow-right ml-2" })
      ] })
    ] })
  ] }),
  /* @__PURE__ */ jsx("section", { class: "py-20 bg-white", children: /* @__PURE__ */ jsxs("div", { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxs("div", { class: "mb-20", children: [
      /* @__PURE__ */ jsxs("div", { class: "flex items-center mb-8", children: [
        /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-neutral-500 to-primary-500 rounded-2xl flex items-center justify-center mr-4", children: /* @__PURE__ */ jsx("i", { class: "fas fa-user-graduate text-white text-2xl" }) }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { class: "text-4xl font-display font-bold text-gray-900", children: "Students" }),
          /* @__PURE__ */ jsx("p", { class: "text-gray-600", children: "A clear workspace for learning, schedules, and communication — supported by AI academic guidance." })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { class: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: [
        { icon: "fa-calendar", title: "View Timetables", desc: "Access class schedules and academic calendar" },
        { icon: "fa-book", title: "Course Materials", desc: "Download lectures, notes, and resources" },
        { icon: "fa-file-upload", title: "Submit Assignments", desc: "Upload work and track submission status" },
        { icon: "fa-clipboard-check", title: "Track Attendance", desc: "Monitor your attendance records" },
        { icon: "fa-chart-bar", title: "View Grades", desc: "Check results and academic progress" },
        { icon: "fa-credit-card", title: "Make Payments", desc: "Handle tuition and fees online" },
        { icon: "fa-comments", title: "Communicate", desc: "Connect with faculty and peers" },
        { icon: "fa-robot", title: "Academic Advisor-GPT", desc: "AI guidance for courses and study planning" }
      ].map((feature) => /* @__PURE__ */ jsxs("div", { class: "p-6 bg-neutral-50 rounded-xl hover:shadow-lg transition-all duration-300", children: [
        /* @__PURE__ */ jsx("i", { class: `fas ${feature.icon} text-3xl text-primary-500 mb-4` }),
        /* @__PURE__ */ jsx("h3", { class: "text-lg font-bold text-gray-900 mb-2", children: feature.title }),
        /* @__PURE__ */ jsx("p", { class: "text-gray-600 text-sm", children: feature.desc })
      ] })) })
    ] }),
    /* @__PURE__ */ jsxs("div", { class: "mb-20", children: [
      /* @__PURE__ */ jsxs("div", { class: "flex items-center mb-8", children: [
        /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mr-4", children: /* @__PURE__ */ jsx("i", { class: "fas fa-chalkboard-teacher text-white text-2xl" }) }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { class: "text-4xl font-display font-bold text-gray-900", children: "Professors" }),
          /* @__PURE__ */ jsx("p", { class: "text-gray-600", children: "Simple tools for teaching, grading, and class management — with AI support for content and assessment." })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { class: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: [
        { icon: "fa-robot", title: "Academic Advisor-GPT", desc: "AI assistance for course planning" },
        { icon: "fa-tasks", title: "Manage Courses", desc: "Create and organize course content" },
        { icon: "fa-user-check", title: "Take Attendance", desc: "Quick and easy attendance tracking" },
        { icon: "fa-upload", title: "Upload Materials", desc: "Share resources with students" },
        { icon: "fa-pen", title: "Grade Assignments", desc: "Evaluate and provide feedback" },
        { icon: "fa-comments", title: "Student Communication", desc: "Direct messaging and announcements" },
        { icon: "fa-video", title: "AI Video Creator", desc: "Generate academic video content" },
        { icon: "fa-search", title: "AI Plagiarism Detector", desc: "Check submissions for originality" }
      ].map((feature) => /* @__PURE__ */ jsxs("div", { class: "p-6 bg-accent-50 rounded-xl hover:shadow-lg transition-all duration-300", children: [
        /* @__PURE__ */ jsx("i", { class: `fas ${feature.icon} text-3xl text-accent-500 mb-4` }),
        /* @__PURE__ */ jsx("h3", { class: "text-lg font-bold text-gray-900 mb-2", children: feature.title }),
        /* @__PURE__ */ jsx("p", { class: "text-gray-600 text-sm", children: feature.desc })
      ] })) })
    ] }),
    /* @__PURE__ */ jsxs("div", { class: "mb-20", children: [
      /* @__PURE__ */ jsxs("div", { class: "flex items-center mb-8", children: [
        /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mr-4", children: /* @__PURE__ */ jsx("i", { class: "fas fa-user-shield text-white text-2xl" }) }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { class: "text-4xl font-display font-bold text-gray-900", children: "University Admin" }),
          /* @__PURE__ */ jsx("p", { class: "text-gray-600", children: "Central access to records, admissions, transactions, and academic configuration." })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { class: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: [
        { icon: "fa-user-plus", title: "Process Admissions", desc: "Handle applications and enrollment" },
        { icon: "fa-users", title: "Manage Student Affairs", desc: "Student records and services" },
        { icon: "fa-dollar-sign", title: "Track Payments", desc: "Financial transactions and refunds" },
        { icon: "fa-edit", title: "Update Records", desc: "Academic data management" },
        { icon: "fa-cog", title: "Configure Courses", desc: "Set up course structures" },
        { icon: "fa-life-ring", title: "Support Users", desc: "Help desk and user assistance" }
      ].map((feature) => /* @__PURE__ */ jsxs("div", { class: "p-6 bg-accent-50 rounded-xl hover:shadow-lg transition-all duration-300", children: [
        /* @__PURE__ */ jsx("i", { class: `fas ${feature.icon} text-3xl text-accent-500 mb-4` }),
        /* @__PURE__ */ jsx("h3", { class: "text-lg font-bold text-gray-900 mb-2", children: feature.title }),
        /* @__PURE__ */ jsx("p", { class: "text-gray-600 text-sm", children: feature.desc })
      ] })) })
    ] }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsxs("div", { class: "flex items-center mb-8", children: [
        /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-accent-500 to-primary-500 rounded-2xl flex items-center justify-center mr-4", children: /* @__PURE__ */ jsx("i", { class: "fas fa-chart-line text-white text-2xl" }) }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { class: "text-4xl font-display font-bold text-gray-900", children: "University Management" }),
          /* @__PURE__ */ jsx("p", { class: "text-gray-600", children: "High-level visibility across faculties and operations." })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { class: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: [
        { icon: "fa-tachometer-alt", title: "View Dashboards", desc: "Real-time institutional overview" },
        { icon: "fa-chart-pie", title: "Advanced Analytics", desc: "Deep insights into performance" },
        { icon: "fa-signal", title: "Performance Indicators", desc: "KPIs and metrics tracking" },
        { icon: "fa-exclamation-triangle", title: "Dropout-Risk Insights", desc: "Early warning system" },
        { icon: "fa-clipboard-list", title: "Review Metrics", desc: "Academic and operational data" },
        { icon: "fa-calendar-alt", title: "Smart Schedule Generator", desc: "AI-powered timetable creation" }
      ].map((feature) => /* @__PURE__ */ jsxs("div", { class: "p-6 bg-accent-50 rounded-xl hover:shadow-lg transition-all duration-300", children: [
        /* @__PURE__ */ jsx("i", { class: `fas ${feature.icon} text-3xl text-primary-500 mb-4` }),
        /* @__PURE__ */ jsx("h3", { class: "text-lg font-bold text-gray-900 mb-2", children: feature.title }),
        /* @__PURE__ */ jsx("p", { class: "text-gray-600 text-sm", children: feature.desc })
      ] })) })
    ] })
  ] }) }),
  /* @__PURE__ */ jsx("section", { class: "py-20 bg-gradient-to-r from-primary-500 to-accent-500", children: /* @__PURE__ */ jsxs("div", { class: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
    /* @__PURE__ */ jsx("h2", { class: "text-4xl font-display font-bold text-white mb-6", children: "Ready to Modernize Your University?" }),
    /* @__PURE__ */ jsx("p", { class: "text-xl text-white/90 mb-10", children: "See how leading universities are transforming with EduHub Pro" }),
    /* @__PURE__ */ jsxs("a", { href: "/contact", class: "inline-block px-10 py-5 bg-white text-primary-500 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300", children: [
      "Request University Demo ",
      /* @__PURE__ */ jsx("i", { class: "fas fa-arrow-right ml-2" })
    ] })
  ] }) }),
  /* @__PURE__ */ jsx(Footer, {})
] });
const SchoolsPage = () => /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx(Navigation, {}),
  /* @__PURE__ */ jsx("section", { class: "relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-primary-900 to-primary-900", children: /* @__PURE__ */ jsxs("div", { class: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
    /* @__PURE__ */ jsxs("div", { class: "inline-block mb-6 px-6 py-2 bg-white/20 text-white rounded-full text-sm font-semibold backdrop-blur-sm", children: [
      /* @__PURE__ */ jsx("i", { class: "fas fa-school mr-2" }),
      "School Management System"
    ] }),
    /* @__PURE__ */ jsx("h1", { class: "text-5xl md:text-6xl font-display font-bold text-white mb-6", children: "School Management System (SMS)" }),
    /* @__PURE__ */ jsx("p", { class: "text-xl text-white/90 max-w-3xl mx-auto mb-8", children: "A complete platform that connects teachers, students, parents, and administrators in one organized system. Integrates with existing portals and adapts to each school's workflow." }),
    /* @__PURE__ */ jsxs("a", { href: "/contact", class: "inline-block px-8 py-4 bg-white text-primary-900 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300", children: [
      "Schedule Demo ",
      /* @__PURE__ */ jsx("i", { class: "fas fa-arrow-right ml-2" })
    ] })
  ] }) }),
  /* @__PURE__ */ jsx("section", { class: "py-20 bg-white", children: /* @__PURE__ */ jsxs("div", { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxs("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-12 mb-20", children: [
      /* @__PURE__ */ jsxs("div", { class: "p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl", children: [
        /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx("i", { class: "fas fa-user-graduate text-white text-2xl" }) }),
        /* @__PURE__ */ jsx("h2", { class: "text-3xl font-display font-bold text-gray-900 mb-4", children: "For Students" }),
        /* @__PURE__ */ jsxs("ul", { class: "space-y-3", children: [
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "Access lessons and assignments" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "View timetables and schedules" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "Track attendance records" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "Check results and grades" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "Communicate with teachers" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "AI Academic Advisor for study plans" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "p-8 bg-gradient-to-br from-neutral-50 to-accent-50 rounded-2xl", children: [
        /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-neutral-500 to-primary-500 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx("i", { class: "fas fa-chalkboard-teacher text-white text-2xl" }) }),
        /* @__PURE__ */ jsx("h2", { class: "text-3xl font-display font-bold text-gray-900 mb-4", children: "For Teachers" }),
        /* @__PURE__ */ jsxs("ul", { class: "space-y-3", children: [
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "Take attendance efficiently" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "Manage classes and sections" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "Upload assignments and materials" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "Grade student work quickly" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "Communicate with parents and students" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "AI Video Creator for learning content" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "AI Plagiarism Detector" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl", children: [
        /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx("i", { class: "fas fa-user-shield text-white text-2xl" }) }),
        /* @__PURE__ */ jsx("h2", { class: "text-3xl font-display font-bold text-gray-900 mb-4", children: "For School Admin" }),
        /* @__PURE__ */ jsxs("ul", { class: "space-y-3", children: [
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "Manage admissions process" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "Oversee student affairs" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "Follow up on payments and fees" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "Configure classes and sections" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "Manage school communication" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "Smart Schedule Generator for timetables" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl", children: [
        /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx("i", { class: "fas fa-users text-white text-2xl" }) }),
        /* @__PURE__ */ jsx("h2", { class: "text-3xl font-display font-bold text-gray-900 mb-4", children: "For Parents" }),
        /* @__PURE__ */ jsxs("ul", { class: "space-y-3", children: [
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "View child's progress and grades" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "Track attendance in real-time" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "Check school updates and announcements" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "Communicate directly with teachers" })
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
            /* @__PURE__ */ jsx("span", { children: "Make online payments securely" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { class: "p-8 bg-gradient-to-r from-accent-50 to-accent-50 rounded-2xl", children: [
      /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-accent-500 to-primary-500 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx("i", { class: "fas fa-chart-line text-white text-2xl" }) }),
      /* @__PURE__ */ jsx("h2", { class: "text-3xl font-display font-bold text-gray-900 mb-4", children: "For School Management" }),
      /* @__PURE__ */ jsxs("div", { class: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: [
        /* @__PURE__ */ jsxs("div", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3 text-xl" }),
          /* @__PURE__ */ jsx("span", { class: "text-lg", children: "View comprehensive dashboards" })
        ] }),
        /* @__PURE__ */ jsxs("div", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3 text-xl" }),
          /* @__PURE__ */ jsx("span", { class: "text-lg", children: "Use Advanced Analytics tools" })
        ] }),
        /* @__PURE__ */ jsxs("div", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3 text-xl" }),
          /* @__PURE__ */ jsx("span", { class: "text-lg", children: "Review performance insights" })
        ] }),
        /* @__PURE__ */ jsxs("div", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3 text-xl" }),
          /* @__PURE__ */ jsx("span", { class: "text-lg", children: "Track attendance patterns" })
        ] }),
        /* @__PURE__ */ jsxs("div", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3 text-xl" }),
          /* @__PURE__ */ jsx("span", { class: "text-lg", children: "Monitor school-wide activity" })
        ] }),
        /* @__PURE__ */ jsxs("div", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3 text-xl" }),
          /* @__PURE__ */ jsx("span", { class: "text-lg", children: "Access detailed reports" })
        ] })
      ] })
    ] })
  ] }) }),
  /* @__PURE__ */ jsx("section", { class: "py-20 bg-gradient-to-r from-accent-500 to-accent-500", children: /* @__PURE__ */ jsxs("div", { class: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
    /* @__PURE__ */ jsx("h2", { class: "text-4xl font-display font-bold text-white mb-6", children: "Transform Your School Today" }),
    /* @__PURE__ */ jsx("p", { class: "text-xl text-white/90 mb-10", children: "Join schools worldwide using EduHub Pro for better education management" }),
    /* @__PURE__ */ jsxs("a", { href: "/contact", class: "inline-block px-10 py-5 bg-white text-accent-500 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300", children: [
      "Request School Demo ",
      /* @__PURE__ */ jsx("i", { class: "fas fa-arrow-right ml-2" })
    ] })
  ] }) }),
  /* @__PURE__ */ jsx(Footer, {})
] });
const NurseriesPage = () => /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx(Navigation, {}),
  /* @__PURE__ */ jsx("section", { class: "relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-primary-900 to-primary-900", children: /* @__PURE__ */ jsxs("div", { class: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
    /* @__PURE__ */ jsxs("div", { class: "inline-block mb-6 px-6 py-2 bg-white/20 text-white rounded-full text-sm font-semibold backdrop-blur-sm", children: [
      /* @__PURE__ */ jsx("i", { class: "fas fa-baby mr-2" }),
      "Preschool System"
    ] }),
    /* @__PURE__ */ jsx("h1", { class: "text-5xl md:text-6xl font-display font-bold text-white mb-6", children: "Nurseries & Pre-K System" }),
    /* @__PURE__ */ jsx("p", { class: "text-xl text-white/90 max-w-3xl mx-auto mb-8", children: "A tailored system for nurseries and early-learning centers managing daily routines, activities, communication, and safety with AI-powered insights." }),
    /* @__PURE__ */ jsxs("a", { href: "/contact", class: "inline-block px-8 py-4 bg-white text-primary-900 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300", children: [
      "Schedule Demo ",
      /* @__PURE__ */ jsx("i", { class: "fas fa-arrow-right ml-2" })
    ] })
  ] }) }),
  /* @__PURE__ */ jsx("section", { class: "py-20 bg-white", children: /* @__PURE__ */ jsx("div", { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxs("div", { class: "grid grid-cols-1 lg:grid-cols-2 gap-12", children: [
    /* @__PURE__ */ jsxs("div", { class: "p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl", children: [
      /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx("i", { class: "fas fa-chalkboard-teacher text-white text-2xl" }) }),
      /* @__PURE__ */ jsx("h2", { class: "text-3xl font-display font-bold text-gray-900 mb-6", children: "For Teachers" }),
      /* @__PURE__ */ jsxs("ul", { class: "space-y-4", children: [
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Take daily attendance" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Update daily timelines and activities" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Log meals, naps, and milestones" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Submit incident or medication forms" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Share photos and updates with parents" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Manage classroom operations" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "AI Video Creator (early-learning mode)" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { class: "p-8 bg-gradient-to-br from-neutral-50 to-accent-50 rounded-2xl", children: [
      /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-neutral-500 to-primary-500 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx("i", { class: "fas fa-users text-white text-2xl" }) }),
      /* @__PURE__ */ jsx("h2", { class: "text-3xl font-display font-bold text-gray-900 mb-6", children: "For Parents" }),
      /* @__PURE__ */ jsxs("ul", { class: "space-y-4", children: [
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "See real-time daily updates" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "View activities and photos instantly" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Receive push notifications" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Follow events and calendars" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Communicate directly with teachers" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Track child's development milestones" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { class: "p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl", children: [
      /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx("i", { class: "fas fa-user-shield text-white text-2xl" }) }),
      /* @__PURE__ */ jsx("h2", { class: "text-3xl font-display font-bold text-gray-900 mb-6", children: "For Administration" }),
      /* @__PURE__ */ jsxs("ul", { class: "space-y-4", children: [
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Manage admissions and enrollment" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Handle payments and refunds" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Configure classes and age groups" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Oversee teacher management" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Manage supplies and resources" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-accent-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Set yearly themes and calendars" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { class: "p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl", children: [
      /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-accent-500 to-primary-500 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx("i", { class: "fas fa-chart-line text-white text-2xl" }) }),
      /* @__PURE__ */ jsx("h2", { class: "text-3xl font-display font-bold text-gray-900 mb-6", children: "For Management" }),
      /* @__PURE__ */ jsxs("ul", { class: "space-y-4", children: [
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "View center performance dashboards" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Use Advanced Analytics" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Track daily and yearly progress" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Smart Schedule Generator (preschool mode)" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Monitor incidents and safety" })
        ] }),
        /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-check-circle text-primary-500 mt-1 mr-3" }),
          /* @__PURE__ */ jsx("span", { children: "Access detailed operational reports" })
        ] })
      ] })
    ] })
  ] }) }) }),
  /* @__PURE__ */ jsx("section", { class: "py-20 bg-gradient-to-r from-accent-500 to-accent-500", children: /* @__PURE__ */ jsxs("div", { class: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
    /* @__PURE__ */ jsx("h2", { class: "text-4xl font-display font-bold text-white mb-6", children: "Nurture Young Minds Better" }),
    /* @__PURE__ */ jsx("p", { class: "text-xl text-white/90 mb-10", children: "Give your preschool the tools to provide exceptional early learning care" }),
    /* @__PURE__ */ jsxs("a", { href: "/contact", class: "inline-block px-10 py-5 bg-white text-accent-500 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300", children: [
      "Request Nursery Demo ",
      /* @__PURE__ */ jsx("i", { class: "fas fa-arrow-right ml-2" })
    ] })
  ] }) }),
  /* @__PURE__ */ jsx(Footer, {})
] });
const LMSPage = () => /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx(Navigation, {}),
  /* @__PURE__ */ jsx("section", { class: "relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-primary-900 to-primary-900", children: /* @__PURE__ */ jsxs("div", { class: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
    /* @__PURE__ */ jsx("h1", { class: "text-5xl md:text-6xl font-display font-bold text-white mb-6", children: "Learning Management System" }),
    /* @__PURE__ */ jsx("p", { class: "text-xl text-white/90 max-w-3xl mx-auto mb-8", children: "Designed to simplify training for organizations of all sizes. Flexible, scalable, and intuitive for employees, field workers, volunteers, or students." })
  ] }) }),
  /* @__PURE__ */ jsx("section", { class: "py-20 bg-white", children: /* @__PURE__ */ jsxs("div", { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsx("div", { class: "text-center mb-16", children: /* @__PURE__ */ jsx("h2", { class: "text-4xl font-display font-bold text-gray-900 mb-6", children: "What Makes It Different" }) }),
    /* @__PURE__ */ jsxs("div", { class: "grid grid-cols-1 md:grid-cols-3 gap-8 mb-20", children: [
      /* @__PURE__ */ jsxs("div", { class: "text-center p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl", children: [
        /* @__PURE__ */ jsx("i", { class: "fas fa-language text-5xl text-primary-500 mb-4" }),
        /* @__PURE__ */ jsx("h3", { class: "text-2xl font-bold text-gray-900 mb-3", children: "Multilingual" }),
        /* @__PURE__ */ jsx("p", { class: "text-gray-600", children: "Built for multilingual environments including English, Arabic, and more" })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "text-center p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl", children: [
        /* @__PURE__ */ jsx("i", { class: "fas fa-wifi text-5xl text-accent-500 mb-4" }),
        /* @__PURE__ */ jsx("h3", { class: "text-2xl font-bold text-gray-900 mb-3", children: "Low-Connectivity" }),
        /* @__PURE__ */ jsx("p", { class: "text-gray-600", children: "Optimized for regions with limited internet access" })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "text-center p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl", children: [
        /* @__PURE__ */ jsx("i", { class: "fas fa-graduation-cap text-5xl text-accent-500 mb-4" }),
        /* @__PURE__ */ jsx("h3", { class: "text-2xl font-bold text-gray-900 mb-3", children: "Blended Learning" }),
        /* @__PURE__ */ jsx("p", { class: "text-gray-600", children: "Supports both online and in-person training sessions" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-8", children: [
      { title: "Course Management", icon: "fa-book", items: ["Create, edit, and schedule courses", "Add videos, PDFs, presentations, quizzes", "Set prerequisites and learning paths", "Manage instructors and training groups"] },
      { title: "Learner Portal", icon: "fa-user-graduate", items: ["Personalized progress dashboard", "Interactive quizzes and assignments", "Discussion forums", "Achievements and certificates"] },
      { title: "Instructor Module", icon: "fa-chalkboard-teacher", items: ["Upload content easily", "Track learner performance", "Create quizzes and question banks", "Issue course announcements"] },
      { title: "Admin Control Panel", icon: "fa-cog", items: ["Manage users, roles, permissions", "Create organizations and departments", "Track KPIs and generate reports", "Configure branding and certificates"] },
      { title: "Certification Module", icon: "fa-certificate", items: ["Auto-generate certificates", "Custom certificate templates", "Unique verification codes", "Digital badge system"] },
      { title: "Reports & Analytics", icon: "fa-chart-bar", items: ["Track learner progress", "Monitor course performance", "Measure completion rates", "Program impact dashboard"] }
    ].map((module) => /* @__PURE__ */ jsxs("div", { class: "p-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl hover:shadow-xl transition-all duration-300", children: [
      /* @__PURE__ */ jsxs("div", { class: "flex items-center mb-6", children: [
        /* @__PURE__ */ jsx("div", { class: "w-14 h-14 bg-gradient-to-br from-accent-500 to-accent-500 rounded-xl flex items-center justify-center mr-4", children: /* @__PURE__ */ jsx("i", { class: `fas ${module.icon} text-white text-xl` }) }),
        /* @__PURE__ */ jsx("h3", { class: "text-2xl font-bold text-gray-900", children: module.title })
      ] }),
      /* @__PURE__ */ jsx("ul", { class: "space-y-2", children: module.items.map((item) => /* @__PURE__ */ jsxs("li", { class: "flex items-start text-gray-600", children: [
        /* @__PURE__ */ jsx("i", { class: "fas fa-check text-primary-500 mt-1 mr-3" }),
        /* @__PURE__ */ jsx("span", { children: item })
      ] })) })
    ] })) })
  ] }) }),
  /* @__PURE__ */ jsx("section", { class: "py-20 bg-gradient-to-r from-primary-500 to-accent-500", children: /* @__PURE__ */ jsxs("div", { class: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
    /* @__PURE__ */ jsx("h2", { class: "text-4xl font-display font-bold text-white mb-6", children: "Start Your LMS Journey" }),
    /* @__PURE__ */ jsxs("a", { href: "/contact", class: "inline-block px-10 py-5 bg-white text-primary-500 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300", children: [
      "Request LMS Demo ",
      /* @__PURE__ */ jsx("i", { class: "fas fa-arrow-right ml-2" })
    ] })
  ] }) }),
  /* @__PURE__ */ jsx(Footer, {})
] });
const PortfolioPage = () => /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx(Navigation, {}),
  /* @__PURE__ */ jsx("section", { class: "relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-primary-900 to-primary-900", children: /* @__PURE__ */ jsxs("div", { class: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
    /* @__PURE__ */ jsx("h1", { class: "text-5xl md:text-6xl font-display font-bold text-white mb-6", children: "Student Portfolio" }),
    /* @__PURE__ */ jsx("p", { class: "text-xl text-white/90 max-w-3xl mx-auto", children: "A personalized digital space where learners showcase achievements, track progress, and build a comprehensive learning profile." })
  ] }) }),
  /* @__PURE__ */ jsx("section", { class: "py-20 bg-white", children: /* @__PURE__ */ jsxs("div", { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxs("div", { class: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { class: "text-4xl font-display font-bold text-gray-900 mb-6", children: "Why the Student Portfolio Matters" }),
        /* @__PURE__ */ jsx("p", { class: "text-lg text-gray-600 mb-6", children: "The portfolio bridges the gap between learning and real-world readiness. It helps students understand their growth, stay motivated, and present their competencies professionally." }),
        /* @__PURE__ */ jsx("p", { class: "text-lg text-gray-600", children: "A key tool for career development and lifelong learning that empowers students to own their learning journey while giving instructors and employers clear insight into skills and accomplishments." })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "bg-gradient-to-br from-accent-50 to-accent-50 p-8 rounded-2xl", children: [
        /* @__PURE__ */ jsx("i", { class: "fas fa-award text-6xl text-primary-500 mb-6" }),
        /* @__PURE__ */ jsx("h3", { class: "text-2xl font-bold text-gray-900 mb-4", children: "Empower Learning Journey" }),
        /* @__PURE__ */ jsx("p", { class: "text-gray-600", children: "Track every milestone, celebrate every achievement, and build a professional learning profile that opens doors." })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-8", children: [
      /* @__PURE__ */ jsxs("div", { class: "p-8 bg-gradient-to-br from-neutral-50 to-accent-50 rounded-2xl", children: [
        /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-neutral-500 to-primary-500 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx("i", { class: "fas fa-chart-line text-white text-2xl" }) }),
        /* @__PURE__ */ jsx("h3", { class: "text-2xl font-bold text-gray-900 mb-4", children: "Track Learning Progress" }),
        /* @__PURE__ */ jsx("p", { class: "text-gray-600 mb-4", children: "View all completed courses, ongoing training, quiz scores, assignments, and certificates in one organized dashboard." }),
        /* @__PURE__ */ jsxs("ul", { class: "space-y-2 text-gray-600", children: [
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check text-primary-500 mr-2 mt-1" }),
            "Course completion history"
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check text-primary-500 mr-2 mt-1" }),
            "Performance analytics"
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check text-primary-500 mr-2 mt-1" }),
            "Real-time progress tracking"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl", children: [
        /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx("i", { class: "fas fa-trophy text-white text-2xl" }) }),
        /* @__PURE__ */ jsx("h3", { class: "text-2xl font-bold text-gray-900 mb-4", children: "Showcase Achievements" }),
        /* @__PURE__ */ jsx("p", { class: "text-gray-600 mb-4", children: "Dedicated achievements wall highlighting your learning milestones." }),
        /* @__PURE__ */ jsxs("ul", { class: "space-y-2 text-gray-600", children: [
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check text-accent-500 mr-2 mt-1" }),
            "Certificates and credentials"
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check text-accent-500 mr-2 mt-1" }),
            "Badges and points"
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check text-accent-500 mr-2 mt-1" }),
            "Participation records"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl", children: [
        /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx("i", { class: "fas fa-user-circle text-white text-2xl" }) }),
        /* @__PURE__ */ jsx("h3", { class: "text-2xl font-bold text-gray-900 mb-4", children: "Professional Learning Profile" }),
        /* @__PURE__ */ jsx("p", { class: "text-gray-600 mb-4", children: "Create a customizable profile showcasing your skills and competencies." }),
        /* @__PURE__ */ jsxs("ul", { class: "space-y-2 text-gray-600", children: [
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check text-accent-500 mr-2 mt-1" }),
            "Personal information"
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check text-accent-500 mr-2 mt-1" }),
            "Skills and competencies gained"
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check text-accent-500 mr-2 mt-1" }),
            "Training history"
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check text-accent-500 mr-2 mt-1" }),
            "Uploaded projects"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl", children: [
        /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-accent-500 to-primary-500 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx("i", { class: "fas fa-share-alt text-white text-2xl" }) }),
        /* @__PURE__ */ jsx("h3", { class: "text-2xl font-bold text-gray-900 mb-4", children: "Download and Share" }),
        /* @__PURE__ */ jsx("p", { class: "text-gray-600 mb-4", children: "Export and share your portfolio with employers, schools, or training centers." }),
        /* @__PURE__ */ jsxs("ul", { class: "space-y-2 text-gray-600", children: [
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check text-primary-500 mr-2 mt-1" }),
            "Certificate downloads"
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check text-primary-500 mr-2 mt-1" }),
            "Portfolio summary export"
          ] }),
          /* @__PURE__ */ jsxs("li", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("i", { class: "fas fa-check text-primary-500 mr-2 mt-1" }),
            "Verification system"
          ] })
        ] })
      ] })
    ] })
  ] }) }),
  /* @__PURE__ */ jsx("section", { class: "py-20 bg-gradient-to-r from-primary-500 to-primary-500", children: /* @__PURE__ */ jsxs("div", { class: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
    /* @__PURE__ */ jsx("h2", { class: "text-4xl font-display font-bold text-white mb-6", children: "Build Your Learning Legacy" }),
    /* @__PURE__ */ jsxs("a", { href: "/contact", class: "inline-block px-10 py-5 bg-white text-primary-500 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300", children: [
      "Get Started Today ",
      /* @__PURE__ */ jsx("i", { class: "fas fa-arrow-right ml-2" })
    ] })
  ] }) }),
  /* @__PURE__ */ jsx(Footer, {})
] });
const AboutPage = () => /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx(Navigation, {}),
  /* @__PURE__ */ jsx("section", { class: "relative pt-32 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900", children: /* @__PURE__ */ jsxs("div", { class: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
    /* @__PURE__ */ jsx("h1", { class: "text-5xl md:text-6xl font-display font-bold text-white mb-6", children: "About EduHub Pro" }),
    /* @__PURE__ */ jsx("p", { class: "text-xl text-white/90 max-w-3xl mx-auto", children: "10 Years of Innovation in Education Technology" })
  ] }) }),
  /* @__PURE__ */ jsx("section", { class: "py-20 bg-white", children: /* @__PURE__ */ jsxs("div", { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxs("div", { class: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { class: "text-4xl font-display font-bold text-gray-900 mb-6", children: "Who We Are" }),
        /* @__PURE__ */ jsx("p", { class: "text-lg text-gray-600 mb-4", children: "EduHub Pro is a digital solutions company dedicated to transforming how educational institutions operate, communicate, and grow." }),
        /* @__PURE__ */ jsx("p", { class: "text-lg text-gray-600", children: "For the past 10 years, our focus has been on building smart, reliable platforms that support learning and administration across all levels of education." })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "bg-gradient-to-br from-primary-100 to-accent-100 p-12 rounded-2xl text-center", children: [
        /* @__PURE__ */ jsx("div", { class: "text-6xl font-bold text-primary-600 mb-2", children: "10+" }),
        /* @__PURE__ */ jsx("div", { class: "text-xl text-gray-700 font-semibold", children: "Years of Excellence" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { class: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20", children: [
      /* @__PURE__ */ jsxs("div", { class: "bg-gradient-to-br from-accent-50 to-accent-50 p-12 rounded-2xl text-center order-2 lg:order-1", children: [
        /* @__PURE__ */ jsx("i", { class: "fas fa-lightbulb text-6xl text-accent-500 mb-4" }),
        /* @__PURE__ */ jsx("div", { class: "text-xl text-gray-700 font-semibold", children: "Innovation-Driven" })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "order-1 lg:order-2", children: [
        /* @__PURE__ */ jsx("h2", { class: "text-4xl font-display font-bold text-gray-900 mb-6", children: "Why We Are Here" }),
        /* @__PURE__ */ jsx("p", { class: "text-lg text-gray-600", children: "Educational institutions — universities, schools, nurseries, and Pre-K centers — need tools that connect people, data, and learning in one place. EduHub Pro develops solutions that make this possible: clear, reliable, and ready for everyday use." })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-8 mb-20", children: [
      /* @__PURE__ */ jsxs("div", { class: "p-8 bg-gradient-to-br from-neutral-50 to-accent-50 rounded-2xl", children: [
        /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-neutral-500 to-primary-500 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx("i", { class: "fas fa-bullseye text-white text-2xl" }) }),
        /* @__PURE__ */ jsx("h3", { class: "text-2xl font-bold text-gray-900 mb-4", children: "Our Mission" }),
        /* @__PURE__ */ jsx("p", { class: "text-gray-600 text-lg", children: "To turn everyday educational work into a simple, connected, and intelligent experience through innovative digital solutions designed for real institutional needs." })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "p-8 bg-gradient-to-br from-accent-50 to-accent-50 rounded-2xl", children: [
        /* @__PURE__ */ jsx("div", { class: "w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-500 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx("i", { class: "fas fa-eye text-white text-2xl" }) }),
        /* @__PURE__ */ jsx("h3", { class: "text-2xl font-bold text-gray-900 mb-4", children: "Our Vision" }),
        /* @__PURE__ */ jsx("p", { class: "text-gray-600 text-lg", children: "To lead the evolution of education by empowering every institution to perform at its best — today and in the future." })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { class: "bg-gradient-to-r from-primary-500 to-accent-500 p-12 rounded-2xl text-center", children: [
      /* @__PURE__ */ jsx("h2", { class: "text-3xl font-display font-bold text-white mb-6", children: "Our Core Values" }),
      /* @__PURE__ */ jsx("div", { class: "grid grid-cols-2 md:grid-cols-4 gap-8", children: [
        { icon: "fa-lightbulb", text: "Innovation" },
        { icon: "fa-heart", text: "Dedication" },
        { icon: "fa-users", text: "Collaboration" },
        { icon: "fa-star", text: "Excellence" }
      ].map((value) => /* @__PURE__ */ jsxs("div", { class: "text-center", children: [
        /* @__PURE__ */ jsx("i", { class: `fas ${value.icon} text-4xl text-white mb-3` }),
        /* @__PURE__ */ jsx("div", { class: "text-lg font-semibold text-white", children: value.text })
      ] })) })
    ] })
  ] }) }),
  /* @__PURE__ */ jsx("section", { class: "py-20 bg-gradient-to-br from-gray-50 to-neutral-50", children: /* @__PURE__ */ jsxs("div", { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
    /* @__PURE__ */ jsx("h2", { class: "text-4xl font-display font-bold text-gray-900 mb-12", children: "By The Numbers" }),
    /* @__PURE__ */ jsx("div", { class: "grid grid-cols-2 md:grid-cols-4 gap-8", children: [
      { number: "500+", label: "Institutions Served" },
      { number: "100K+", label: "Active Users" },
      { number: "25+", label: "Countries" },
      { number: "99.9%", label: "Uptime" }
    ].map((stat) => /* @__PURE__ */ jsxs("div", { class: "p-8 bg-white rounded-2xl shadow-lg", children: [
      /* @__PURE__ */ jsx("div", { class: "text-4xl font-bold text-primary-600 mb-2", children: stat.number }),
      /* @__PURE__ */ jsx("div", { class: "text-gray-600", children: stat.label })
    ] })) })
  ] }) }),
  /* @__PURE__ */ jsx("section", { class: "py-20 bg-gradient-to-r from-primary-600 to-accent-600", children: /* @__PURE__ */ jsxs("div", { class: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
    /* @__PURE__ */ jsx("h2", { class: "text-4xl font-display font-bold text-white mb-6", children: "Ready to Transform Your Institution?" }),
    /* @__PURE__ */ jsx("p", { class: "text-xl text-white/90 mb-10", children: "Join the education revolution and see what EduHub Pro can do for you" }),
    /* @__PURE__ */ jsxs("a", { href: "/contact", class: "inline-block px-10 py-5 bg-white text-primary-600 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300", children: [
      "Request a Demo ",
      /* @__PURE__ */ jsx("i", { class: "fas fa-arrow-right ml-2" })
    ] })
  ] }) }),
  /* @__PURE__ */ jsx(Footer, {})
] });
const ContactPage = () => /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx(Navigation, {}),
  /* @__PURE__ */ jsx("section", { class: "relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-primary-800 to-accent-900", children: /* @__PURE__ */ jsxs("div", { class: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
    /* @__PURE__ */ jsx("h1", { class: "text-5xl md:text-6xl font-display font-bold text-white mb-6", children: "Get In Touch" }),
    /* @__PURE__ */ jsx("p", { class: "text-xl text-white/90 max-w-3xl mx-auto", children: "Interested in working with us? Whether you're a university, school, nursery, or organization looking to partner, our team is ready to connect." })
  ] }) }),
  /* @__PURE__ */ jsx("section", { class: "py-20 bg-white", children: /* @__PURE__ */ jsx("div", { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxs("div", { class: "grid grid-cols-1 lg:grid-cols-2 gap-12", children: [
    /* @__PURE__ */ jsxs("div", { class: "bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-2xl", children: [
      /* @__PURE__ */ jsx("h2", { class: "text-3xl font-display font-bold text-gray-900 mb-6", children: "Send Us a Message" }),
      /* @__PURE__ */ jsxs("form", { id: "contact-form", class: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { class: "block text-gray-700 font-semibold mb-2", children: "Name *" }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "text",
              name: "name",
              required: true,
              class: "w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none transition-colors",
              placeholder: "Your full name"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { class: "block text-gray-700 font-semibold mb-2", children: "Email *" }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "email",
              name: "email",
              required: true,
              class: "w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none transition-colors",
              placeholder: "your@email.com"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { class: "block text-gray-700 font-semibold mb-2", children: "Institution / Organization *" }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "text",
              name: "institution",
              required: true,
              class: "w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none transition-colors",
              placeholder: "Your institution name"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { class: "block text-gray-700 font-semibold mb-2", children: "Institution Type" }),
          /* @__PURE__ */ jsxs(
            "select",
            {
              name: "type",
              class: "w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none transition-colors",
              children: [
                /* @__PURE__ */ jsx("option", { value: "", children: "Select type..." }),
                /* @__PURE__ */ jsx("option", { value: "university", children: "University" }),
                /* @__PURE__ */ jsx("option", { value: "school", children: "School" }),
                /* @__PURE__ */ jsx("option", { value: "nursery", children: "Nursery / Pre-K" }),
                /* @__PURE__ */ jsx("option", { value: "training", children: "Training Organization" }),
                /* @__PURE__ */ jsx("option", { value: "other", children: "Other" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { class: "block text-gray-700 font-semibold mb-2", children: "Your Message *" }),
          /* @__PURE__ */ jsx(
            "textarea",
            {
              name: "message",
              required: true,
              rows: "5",
              class: "w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none transition-colors",
              placeholder: "Tell us about your needs..."
            }
          )
        ] }),
        /* @__PURE__ */ jsxs(
          "button",
          {
            type: "submit",
            class: "w-full px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300",
            children: [
              /* @__PURE__ */ jsx("i", { class: "fas fa-paper-plane mr-2" }),
              "Send Message"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsxs("div", { class: "mb-8", children: [
        /* @__PURE__ */ jsx("h2", { class: "text-3xl font-display font-bold text-gray-900 mb-6", children: "Contact Information" }),
        /* @__PURE__ */ jsxs("div", { class: "space-y-6", children: [
          /* @__PURE__ */ jsxs("div", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("div", { class: "w-12 h-12 bg-gradient-to-br from-primary-900 to-primary-500 rounded-xl flex items-center justify-center mr-4", children: /* @__PURE__ */ jsx("i", { class: "fas fa-envelope text-white text-lg" }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("div", { class: "font-semibold text-gray-900 mb-1", children: "Email" }),
              /* @__PURE__ */ jsx("a", { href: "mailto:info@eduhub-pro.com", class: "text-primary-500 hover:text-primary-600 block", children: "info@eduhub-pro.com" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("div", { class: "w-12 h-12 bg-gradient-to-br from-primary-900 to-primary-500 rounded-xl flex items-center justify-center mr-4", children: /* @__PURE__ */ jsx("i", { class: "fas fa-phone text-white text-lg" }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("div", { class: "font-semibold text-gray-900 mb-1", children: "Phone" }),
              /* @__PURE__ */ jsx("a", { href: "tel:+201011122496", class: "text-primary-500 hover:text-primary-600", children: "+20 101 112 2496" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { class: "flex items-start", children: [
            /* @__PURE__ */ jsx("div", { class: "w-12 h-12 bg-gradient-to-br from-primary-900 to-primary-500 rounded-xl flex items-center justify-center mr-4", children: /* @__PURE__ */ jsx("i", { class: "fas fa-clock text-white text-lg" }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("div", { class: "font-semibold text-gray-900 mb-1", children: "Business Hours" }),
              /* @__PURE__ */ jsx("div", { class: "text-gray-600", children: "Sunday - Thursday: 9:00 AM - 6:00 PM" }),
              /* @__PURE__ */ jsx("div", { class: "text-gray-600", children: "24/7 Support Available" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "p-8 bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl", children: [
        /* @__PURE__ */ jsx("h3", { class: "text-2xl font-bold text-gray-900 mb-4", children: "Request a Demo" }),
        /* @__PURE__ */ jsx("p", { class: "text-gray-600 mb-6", children: "See EduHub Pro in action! Our team will walk you through the platform, answer your questions, and help you explore the tools that best fit your institution's needs." }),
        /* @__PURE__ */ jsxs("button", { class: "w-full px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-xl font-bold hover:shadow-xl hover:scale-105 transition-all duration-300", children: [
          /* @__PURE__ */ jsx("i", { class: "fas fa-video mr-2" }),
          "Schedule Demo Call"
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { class: "mt-8", children: [
        /* @__PURE__ */ jsx("h3", { class: "text-xl font-bold text-gray-900 mb-4", children: "Connect With Us" }),
        /* @__PURE__ */ jsxs("div", { class: "flex space-x-4", children: [
          /* @__PURE__ */ jsx("a", { href: "#", class: "w-12 h-12 bg-gradient-to-br from-primary-900 to-primary-500 rounded-xl flex items-center justify-center hover:scale-110 transition-transform duration-300", children: /* @__PURE__ */ jsx("i", { class: "fab fa-linkedin text-white" }) }),
          /* @__PURE__ */ jsx("a", { href: "#", class: "w-12 h-12 bg-gradient-to-br from-primary-900 to-primary-500 rounded-xl flex items-center justify-center hover:scale-110 transition-transform duration-300", children: /* @__PURE__ */ jsx("i", { class: "fab fa-facebook text-white" }) }),
          /* @__PURE__ */ jsx("a", { href: "#", class: "w-12 h-12 bg-gradient-to-br from-primary-900 to-primary-500 rounded-xl flex items-center justify-center hover:scale-110 transition-transform duration-300", children: /* @__PURE__ */ jsx("i", { class: "fab fa-youtube text-white" }) })
        ] })
      ] })
    ] })
  ] }) }) }),
  /* @__PURE__ */ jsx(Footer, {})
] });
const VideosPage = () => /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx(Navigation, {}),
  /* @__PURE__ */ jsx("section", { class: "relative pt-32 pb-20 bg-gradient-to-br from-primary-900 via-primary-900 to-primary-900", children: /* @__PURE__ */ jsxs("div", { class: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
    /* @__PURE__ */ jsxs("div", { class: "inline-block mb-6 px-6 py-2 bg-white/20 text-white rounded-full text-sm font-semibold backdrop-blur-sm", children: [
      /* @__PURE__ */ jsx("i", { class: "fas fa-video mr-2" }),
      "Application Videos"
    ] }),
    /* @__PURE__ */ jsx("h1", { class: "text-5xl md:text-6xl font-display font-bold text-white mb-6", children: "EduHub Pro Application Videos" })
  ] }) }),
  /* @__PURE__ */ jsx("section", { class: "py-20 bg-neutral-50", children: /* @__PURE__ */ jsxs("div", { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsx("div", { class: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8", children: [
      { title: "Getting Started with EduHub Pro", duration: "5:30" },
      { title: "Student Management Overview", duration: "8:15" },
      { title: "Creating and Managing Courses", duration: "10:45" },
      { title: "Attendance Tracking System", duration: "6:20" },
      { title: "Grade Management Tutorial", duration: "7:50" },
      { title: "Communication Tools Guide", duration: "9:10" },
      { title: "Reports and Analytics Dashboard", duration: "12:30" },
      { title: "Mobile App User Guide", duration: "5:45" },
      { title: "Parent Portal Features", duration: "6:55" }
    ].map((video) => /* @__PURE__ */ jsx("div", { class: "bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2", children: /* @__PURE__ */ jsxs("div", { class: "relative bg-gradient-to-br from-primary-900 to-primary-500 aspect-video flex items-center justify-center group cursor-pointer", children: [
      /* @__PURE__ */ jsx("div", { class: "w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300", children: /* @__PURE__ */ jsx("i", { class: "fas fa-play text-white text-3xl ml-1" }) }),
      /* @__PURE__ */ jsx("div", { class: "absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full text-white text-sm font-semibold", children: video.duration })
    ] }) })) }),
    /* @__PURE__ */ jsxs("div", { class: "mt-16 text-center p-12 bg-white rounded-2xl shadow-lg", children: [
      /* @__PURE__ */ jsx("i", { class: "fas fa-video text-5xl text-primary-500 mb-6" }),
      /* @__PURE__ */ jsx("h3", { class: "text-3xl font-display font-bold text-neutral-700 mb-4", children: "More Videos Coming Soon" }),
      /* @__PURE__ */ jsx("p", { class: "text-lg text-neutral-500 mb-8 max-w-2xl mx-auto", children: "We're continuously creating new tutorial videos to help you get the most out of EduHub Pro. Check back regularly for updates!" }),
      /* @__PURE__ */ jsxs("a", { href: "/contact", class: "inline-block px-8 py-4 bg-gradient-to-r from-primary-900 to-primary-500 text-white rounded-xl font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300", children: [
        "Request Custom Training ",
        /* @__PURE__ */ jsx("i", { class: "fas fa-arrow-right ml-2" })
      ] })
    ] })
  ] }) }),
  /* @__PURE__ */ jsx(Footer, {})
] });
const app = new Hono();
app.use(renderer);
app.get("/", (c) => {
  return c.render(
    /* @__PURE__ */ jsx(HomePage, {}),
    {
      title: "EduHub Pro - Smart Education Management Platform",
      description: "Transform your educational institution with EduHub Pro. AI-powered platform for universities, schools, and nurseries. Smart learning, seamless management.",
      keywords: "education management system, LMS, school management, university management, AI education, student portal, learning platform, edtech"
    }
  );
});
app.get("/solutions/universities", (c) => {
  return c.render(
    /* @__PURE__ */ jsx(UniversitiesPage, {}),
    {
      title: "University Management System (UMS) - EduHub Pro",
      description: "Complete digital system for universities supporting academic, administrative, and student processes. AI-powered tools for professors, students, and management.",
      keywords: "university management system, UMS, higher education, student portal, academic management, university software"
    }
  );
});
app.get("/solutions/schools", (c) => {
  return c.render(
    /* @__PURE__ */ jsx(SchoolsPage, {}),
    {
      title: "School Management System (SMS) - EduHub Pro",
      description: "Comprehensive platform connecting teachers, students, parents, and administrators. Smart tools for K-12 education management.",
      keywords: "school management system, SMS, K-12 education, student information system, parent portal, teacher tools"
    }
  );
});
app.get("/solutions/nurseries", (c) => {
  return c.render(
    /* @__PURE__ */ jsx(NurseriesPage, {}),
    {
      title: "Nursery & Pre-K Management System - EduHub Pro",
      description: "Specialized system for nurseries and early-learning centers managing daily routines, activities, communication, and safety.",
      keywords: "nursery management, preschool software, daycare management, early learning, childcare management system"
    }
  );
});
app.get("/lms", (c) => {
  return c.render(
    /* @__PURE__ */ jsx(LMSPage, {}),
    {
      title: "Learning Management System (LMS) - EduHub Pro",
      description: "Flexible, scalable LMS for organizations of all sizes. Multilingual, low-connectivity optimized, with blended learning support.",
      keywords: "LMS, learning management system, online training, e-learning platform, course management, corporate training"
    }
  );
});
app.get("/portfolio", (c) => {
  return c.render(
    /* @__PURE__ */ jsx(PortfolioPage, {}),
    {
      title: "Student Portfolio - Track Your Learning Journey",
      description: "Personalized digital space to showcase achievements, track progress, and build a comprehensive learning profile for career success.",
      keywords: "student portfolio, learning portfolio, academic achievements, digital credentials, skills showcase"
    }
  );
});
app.get("/about", (c) => {
  return c.render(
    /* @__PURE__ */ jsx(AboutPage, {}),
    {
      title: "About EduHub Pro - 10 Years of Education Innovation",
      description: "Leading education technology company transforming how institutions operate, communicate, and grow. 10 years of excellence in edtech.",
      keywords: "about eduhub pro, education technology, edtech company, education innovation, school software provider"
    }
  );
});
app.get("/videos", (c) => {
  return c.render(
    /* @__PURE__ */ jsx(VideosPage, {}),
    {
      title: "Training Videos - EduHub Pro",
      description: "Watch our comprehensive video tutorials and learn how to use EduHub Pro effectively. Step-by-step guides for all features.",
      keywords: "eduhub pro videos, training tutorials, how-to guides, video tutorials, platform training"
    }
  );
});
app.get("/contact", (c) => {
  return c.render(
    /* @__PURE__ */ jsx(ContactPage, {}),
    {
      title: "Contact Us - EduHub Pro",
      description: "Get in touch with EduHub Pro. Request a demo, ask questions, or discuss how we can help transform your educational institution.",
      keywords: "contact eduhub pro, request demo, education software inquiry, support, get in touch"
    }
  );
});
app.post("/api/contact", async (c) => {
  try {
    const body = await c.req.json();
    console.log("Contact form submission:", body);
    return c.json({
      success: true,
      message: "Thank you for your message! We will get back to you soon."
    });
  } catch (error) {
    return c.json({
      success: false,
      message: "There was an error sending your message. Please try again."
    }, 500);
  }
});
async function build() {
  await toSSG(app, fs);
  await cp("./public/static", "./static/static", { recursive: true });
  console.log("Static assets copied.");
}
build();
