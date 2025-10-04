import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import Join from './pages/Join';
import Verify from './pages/Verify';
import Success from './pages/Success';
import Navbar from './components/Navbar';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/join' element={<Join />} />
        <Route path='/verify' element={<Verify />} />
        <Route path='/success' element={<Success />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
