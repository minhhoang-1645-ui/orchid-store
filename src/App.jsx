import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Routes, Route, Outlet, useLocation } from 'react-router';
import Home from './components/Home/Home';
import OrchidDetail from './components/Orchid/OrchidDetail';
import Contact from './components/Contact/Contact';
import useTheme from './components/DarkMode/useTheme';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import { GoogleLogin } from '@react-oauth/google';
import CategoryGrid from './components/CategoryGrid/CategoryGrid';
import List from './components/Orchids';


function AppLayout() {
  const [theme, toggleTheme] = useTheme();
  const location = useLocation();
  const isDetailPage = location.pathname.startsWith('/orchid/');

  return (
    <div className={theme === "dark" ? "bg-dark text-light min-vh-100" : "bg-light text-dark min-vh-100"}>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <Outlet context={{ theme, toggleTheme }} />
      {!isDetailPage && <Footer theme={theme} />}
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route path="orchid/:id" element={<OrchidDetail />} />
        <Route path="about" element={<CategoryGrid />} />
        <Route path="list" element={<List />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>

  
  );
  
}

export default App
