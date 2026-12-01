import { lazy } from 'react'
import { Navigate, Routes, Route } from 'react-router'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'

const History = lazy(() => import('./pages/History.jsx'))
const Members = lazy(() => import('./pages/Members.jsx'))
const MemberDetail = lazy(() => import('./pages/MemberDetail.jsx'))
const Discography = lazy(() => import('./pages/Discography.jsx'))
const AlbumDetail = lazy(() => import('./pages/AlbumDetail.jsx'))
const Gallery = lazy(() => import('./pages/Gallery.jsx'))
const Shop = lazy(() => import('./pages/Shop.jsx'))
const ShopMerch = lazy(() => import('./pages/ShopMerch.jsx'))
const ShopTickets = lazy(() => import('./pages/ShopTickets.jsx'))
const ShopAlbums = lazy(() => import('./pages/ShopAlbums.jsx'))
const Cart = lazy(() => import('./pages/Cart.jsx'))
const Contacts = lazy(() => import('./pages/Contacts.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="history" element={<History />} />
        <Route path="members" element={<Members />} />
        <Route path="members/:id" element={<MemberDetail />} />
        <Route path="discography" element={<Discography />} />
        <Route path="discography/:id" element={<AlbumDetail />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="shop" element={<Shop />}>
          <Route index element={<Navigate to="merch" replace />} />
          <Route path="merch" element={<ShopMerch />} />
          <Route path="tickets" element={<ShopTickets />} />
          <Route path="albums" element={<ShopAlbums />} />
        </Route>
        <Route path="cart" element={<Cart />} />
        <Route path="contacts" element={<Contacts />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
