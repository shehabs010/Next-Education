import { Hono } from 'hono'
import { renderer } from './renderer'
import { HomePage } from './pages/Home'
import { UniversitiesPage } from './pages/Universities'
import { SchoolsPage } from './pages/Schools'
import { NurseriesPage } from './pages/Nurseries'
import { LMSPage } from './pages/LMS'
import { PortfolioPage } from './pages/Portfolio'
import { AboutPage } from './pages/About'
import { ContactPage } from './pages/Contact'
import { VideosPage } from './pages/Videos'

const app = new Hono()

app.use(renderer)

// Home Page
app.get('/', (c) => {
  return c.render(
    <HomePage />,
    {
      title: 'EduHub Pro - Smart Education Management Platform',
      description: 'Transform your educational institution with EduHub Pro. AI-powered platform for universities, schools, and nurseries. Smart learning, seamless management.',
      keywords: 'education management system, LMS, school management, university management, AI education, student portal, learning platform, edtech'
    }
  )
})

// Solutions Pages
app.get('/solutions/universities', (c) => {
  return c.render(
    <UniversitiesPage />,
    {
      title: 'University Management System (UMS) - EduHub Pro',
      description: 'Complete digital system for universities supporting academic, administrative, and student processes. AI-powered tools for professors, students, and management.',
      keywords: 'university management system, UMS, higher education, student portal, academic management, university software'
    }
  )
})

app.get('/solutions/schools', (c) => {
  return c.render(
    <SchoolsPage />,
    {
      title: 'School Management System (SMS) - EduHub Pro',
      description: 'Comprehensive platform connecting teachers, students, parents, and administrators. Smart tools for K-12 education management.',
      keywords: 'school management system, SMS, K-12 education, student information system, parent portal, teacher tools'
    }
  )
})

app.get('/solutions/nurseries', (c) => {
  return c.render(
    <NurseriesPage />,
    {
      title: 'Nursery & Pre-K Management System - EduHub Pro',
      description: 'Specialized system for nurseries and early-learning centers managing daily routines, activities, communication, and safety.',
      keywords: 'nursery management, preschool software, daycare management, early learning, childcare management system'
    }
  )
})

// LMS Page
app.get('/lms', (c) => {
  return c.render(
    <LMSPage />,
    {
      title: 'Learning Management System (LMS) - EduHub Pro',
      description: 'Flexible, scalable LMS for organizations of all sizes. Multilingual, low-connectivity optimized, with blended learning support.',
      keywords: 'LMS, learning management system, online training, e-learning platform, course management, corporate training'
    }
  )
})

// Student Portfolio Page
app.get('/portfolio', (c) => {
  return c.render(
    <PortfolioPage />,
    {
      title: 'Student Portfolio - Track Your Learning Journey',
      description: 'Personalized digital space to showcase achievements, track progress, and build a comprehensive learning profile for career success.',
      keywords: 'student portfolio, learning portfolio, academic achievements, digital credentials, skills showcase'
    }
  )
})

// About Page
app.get('/about', (c) => {
  return c.render(
    <AboutPage />,
    {
      title: 'About EduHub Pro - 10 Years of Education Innovation',
      description: 'Leading education technology company transforming how institutions operate, communicate, and grow. 10 years of excellence in edtech.',
      keywords: 'about eduhub pro, education technology, edtech company, education innovation, school software provider'
    }
  )
})

// Videos Page
app.get('/videos', (c) => {
  return c.render(
    <VideosPage />,
    {
      title: 'Training Videos - EduHub Pro',
      description: 'Watch our comprehensive video tutorials and learn how to use EduHub Pro effectively. Step-by-step guides for all features.',
      keywords: 'eduhub pro videos, training tutorials, how-to guides, video tutorials, platform training'
    }
  )
})

// Contact Page
app.get('/contact', (c) => {
  return c.render(
    <ContactPage />,
    {
      title: 'Contact Us - EduHub Pro',
      description: 'Get in touch with EduHub Pro. Request a demo, ask questions, or discuss how we can help transform your educational institution.',
      keywords: 'contact eduhub pro, request demo, education software inquiry, support, get in touch'
    }
  )
})

// API endpoint for contact form
app.post('/api/contact', async (c) => {
  try {
    const body = await c.req.json()
    
    // Here you would typically send an email or save to database
    // For now, we'll just return a success response
    console.log('Contact form submission:', body)
    
    return c.json({ 
      success: true, 
      message: 'Thank you for your message! We will get back to you soon.' 
    })
  } catch (error) {
    return c.json({ 
      success: false, 
      message: 'There was an error sending your message. Please try again.' 
    }, 500)
  }
})

export default app
