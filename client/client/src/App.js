import {BrowserRouter, Routes,Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import Home from './Pages/Home';
import AddContact from './Pages/AddContact';
import View from './Pages/view';

/* import Edit from './Pages/Edit'; */

function App() {
  return (
    <BrowserRouter>
           <div className="App">
           <ToastContainer position="top-center"/>
           <Routes>
            <Route path='/' element={<Home/>}></Route>
            <Route path='/AddContact' element={<AddContact/>}></Route>
            <Route path='/Update/:id' Component={AddContact}></Route>
            <Route path='/View/:id' element={<View/>}></Route>
           </Routes>
       
    </div>
    </BrowserRouter>
    
  );
}

export default App;
