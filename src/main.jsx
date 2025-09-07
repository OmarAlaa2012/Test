import React from 'react'
import { createRoot } from 'react-dom/client'
import RootView from './root-view.jsx'
import './styles.css'

const container = document.getElementById('root')
const root = createRoot(container)
root.render(<RootView />)
