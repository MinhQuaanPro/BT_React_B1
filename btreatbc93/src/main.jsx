import React from 'react'
import ReactDOM from 'react-dom/client'
import Homepage from './page/Homepage.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

import './index.css'

import GlassesTryOn from './page/glasses-try-on/GlassesTryOn.jsx'

import ShoesStore from './page/ShoesStore/ShoesStore.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    
    {/* <GlassesTryOn /> */}
    
    <ShoesStore />
    
    {/* <Homepage /> */}
  </React.StrictMode>,
)