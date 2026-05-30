import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux' // 1. Import Provider
import store from './redux/store'      // 2. Import store

import Homepage from './page/Homepage.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

import './index.css'

import GlassesTryOn from './page/glasses-try-on/GlassesTryOn.jsx'
import ShoesStore from './page/ShoesStore/ShoesStore.jsx'

// 3. Import component bài tập mới
import MovieBookingPage from './page/MovieBookingPage/MovieBookingPage'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 4. Bọc Provider để Redux hoạt động */}
    <Provider store={store}>
      
      {/* Tạm thời comment các trang cũ lại */}
      {/* <GlassesTryOn /> */}
      {/* <ShoesStore /> */}
      {/* <Homepage /> */}

      {/* 5. Chạy trang đặt vé phim */}
      <MovieBookingPage />
      
    </Provider>
  </React.StrictMode>,
)