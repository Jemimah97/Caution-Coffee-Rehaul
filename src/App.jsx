import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

function PlaceholderScreen({ title }) {
  return (
    <div className="container py-5">
      <h1 className="fw-bold">{title}</h1>
      <p className="text-muted">Screen scaffold ready.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<PlaceholderScreen title="Caution Coffee & Supply" />} />
            <Route path="/catalog" element={<PlaceholderScreen title="Catalog" />} />
            <Route path="/services" element={<PlaceholderScreen title="Services" />} />
            <Route path="/about" element={<PlaceholderScreen title="About Us" />} />
            <Route path="/contact" element={<PlaceholderScreen title="Contact Us" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;