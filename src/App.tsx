import { BrowserRouter, Routes, Route } from 'react-router';
import Home from './Home';
import './App.css'
import ProjectPage from './ProjectPage';

function App() {
  return (

    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/project/:id' element={<ProjectPage/>}/>
      </Routes>
    </BrowserRouter>

  );
}

export default App
