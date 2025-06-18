import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './Components/Header';
import About from './Components/About';
import Contact from './Components/Contact';
import BlogsList from './Components/BlogsList';
import BlogItemDetails from './Components/BlogItemDetails';
import NotFound from './Components/NotFound';
import './App.css';
import BlogItem from './Components/BlogItem';

const App = () => (
  <BrowserRouter>
    <Header />
    <Routes>
      {/* Routes are now wrapped inside the <Routes> component */}
      <Route path="/" element={<BlogsList />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/blogitem" element={<BlogItem />} />
      <Route path="/blogs/:id" element={<BlogItemDetails />} />
      {/* The '*' wildcard for unmatched routes */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App; 


