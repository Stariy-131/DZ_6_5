import { RegistrationForm } from './components/RegistrationForm/RegistrationForm.jsx'
import { ToastContainer, toast } from 'react-toastify';

function App() {
  return (
    <div className='container'>
      <RegistrationForm />
      <ToastContainer /> 
    </div>
  )
}

export default App
