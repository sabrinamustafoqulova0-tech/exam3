
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { lazy } from 'react'
import FilteredComponent from './component/FilteredComponent'

const Layout = lazy(() => import('./Layout/Layout'))
const Home = lazy(() => import('./component/Home'))
const Register = lazy(() => import('./component/Register'))
const About = lazy(() => import('./component/About'))
const Contact = lazy(() => import('./component/Contact'))
const Login = lazy(() => import('./component/Login'))
const Error = lazy(() => import('./component/Error'))
const FavoritesPage = lazy(() => import('./component/Favorites'))
const Account = lazy(() => import('./component/Account'))
const InfoProduct = lazy(() => import('./component/InfoProduct'))
const Card = lazy(() => import('./component/Card'))
const ChekoutPage = lazy(() => import('./component/ChekoutPage'))

function App() {
  

  return (
    <>
    <BrowserRouter>
      <Routes>
        
  <Route element={<Layout />}>
    <Route path='/' element={<Home />} />
    <Route path='/about' element={<About />} />
    <Route path='/contact' element={<Contact />} />
    <Route path="/register" element={<Register />} />
    <Route path="/login" element={<Login />} />
    <Route path="/favorites" element={<FavoritesPage />} />
    <Route path="/cart" element={<Card />} />
    <Route path="/checkout" element={<ChekoutPage />} />
    <Route path="/account/:id" element={<Account />} />
    <Route path="/infoproduct/:id" element={<InfoProduct />} />
    <Route path="/filteredComponent/:id" element={<FilteredComponent />} />
    <Route path="/filteredComponent" element={<FilteredComponent />} />
    <Route path="*" element={<Error />} />
  </Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
