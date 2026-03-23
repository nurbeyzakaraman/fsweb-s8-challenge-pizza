import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './component/HomePage';
import PizzaOrder from './component/PizzaOrder';
import Success from './component/Success';
import { useState } from 'react';

function App() {
  const [orderData, setOrderData] = useState(null);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pizza" element={<PizzaOrder setOrderData={setOrderData} />} />
        <Route path="/success" element={<Success data={orderData} />} />
      </Routes>
    </Router>
  );
}

export default App;
