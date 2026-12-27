import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './site/App'
import InternalApp from './app/InternalApp'
import HowItWorks from './site/HowItWorks'
import './site/styles.css'

const path = window.location.pathname
const Page = path === '/app' || path.startsWith('/app/') ? InternalApp : path === '/how-it-works' ? HowItWorks : App

createRoot(document.getElementById('root')!).render(<React.StrictMode><Page /></React.StrictMode>)
