
import './App.scss'

import { RouterProvider} from 'react-router-dom'
import router from './router'
import { CurrencyProvider } from './context/CurrencyContext'


function App() {
  return (
    <CurrencyProvider>
       <RouterProvider router={router} />
       </CurrencyProvider>
  )
}

export default App
