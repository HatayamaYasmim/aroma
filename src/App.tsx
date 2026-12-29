import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Header } from './components/Header'
import { Home } from './pages/Home'
import { Checkout } from './pages/Checkout'

function App() {
  const [paymentProcessing, setPaymentProcessing] = useState(false)

  return (
    <BrowserRouter>
      <Header navigationDisabled={paymentProcessing} />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/checkout/:productId"
          element={
            <Checkout
              paymentProcessing={paymentProcessing}
              onProcessingChange={setPaymentProcessing}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App