import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TodoProvider } from './context/TodoContext';
import KanbanPage from './components/KanbanPage';
import TodoDetail from './components/TodoDetail';
import ColumnPage from './components/ColumnPage';
import './App.css'

function App() {

  return (
    <TodoProvider>
      <Router>
        <Routes>
          <Route path="/" element={<KanbanPage/>}/>
          <Route path='/todo/:id' element={<TodoDetail/>}/>
          <Route path='/column/:id' element={<ColumnPage/>}/>
        </Routes>
      </Router>
    </TodoProvider>
  );
};

export default App;
