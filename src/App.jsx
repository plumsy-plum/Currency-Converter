import CurrencyConverter from './components/currency-converter'
import './App.css'

function App() {
 

  return (
   <div className='min-h-screen bg-gray-100 flex
    flex-col items-center justify-center bg-cover bg-no-repeat'
    style={{ backgroundImage: `url('https://images.pexels.com/photos/5746260/pexels-photo-5746260.jpeg')` }}>
      <div className='container'>
       <CurrencyConverter/>
      </div>
      </div>
  )
}

export default App
