import { Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { useApp }      from './context/AppContext'

import Navbar   from './components/Navbar'
import Footer   from './components/Footer'
import Toast    from './components/Toast'

import HomePage     from './pages/HomePage'
import ShopPage     from './pages/ShopPage'
import CartPage     from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'

import {
  OrderSuccessPage,
  AboutPage,
  ContactPage,
  LoginPage,
  RegisterPage,
  DashboardPage,
  PremiumPage,
} from './pages/CustomerPages'

import AdminLayout from './pages/admin/AdminLayout'

/* Wrapper so useApp is available inside */
function AppRoutes() {
  const { user } = useApp()

  return (
    <>
      <Toast />

      <Routes>
        {/* Admin / Staff panels — full-page, no shared Navbar/Footer */}
        <Route path="/admin" element={<AdminLayout isStaff={false} />} />
        <Route path="/staff" element={<AdminLayout isStaff={true}  />} />

        {/* Customer-facing pages */}
        <Route
          path="/*"
          element={
            <>
              <Navbar />
              <div style={{ paddingTop: 70, minHeight: '100vh' }}>
                <Routes>
                  <Route path="/"              element={<HomePage />} />
                  <Route path="/shop"          element={<ShopPage />} />
                  <Route path="/cart"          element={<CartPage />} />
                  <Route path="/checkout"      element={<CheckoutPage />} />
                  <Route path="/order-success" element={<OrderSuccessPage />} />
                  <Route path="/about"         element={<AboutPage />} />
                  <Route path="/contact"       element={<ContactPage />} />
                  <Route path="/login"         element={user ? <Navigate to="/dashboard" /> : <LoginPage />} />
                  <Route path="/register"      element={user ? <Navigate to="/dashboard" /> : <RegisterPage />} />
                  <Route path="/dashboard"     element={user ? <DashboardPage /> : <Navigate to="/login" />} />
                  <Route path="/premium"       element={<PremiumPage />} />
                  {/* Catch-all */}
                  <Route path="*" element={<Navigate to="/" />} />
                </Routes>
              </div>
              <Footer />
            </>
          }
        />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  )
}
