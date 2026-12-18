// import './App.css'
import { useAuth } from './contexts/AuthContext'
import LoginPage from './pages/LoginPage'
import MainPage from './pages/CharacterPage'
import AppRouter from './routes/AppRouter';

const App = () => {

  return <AppRouter />;
}

export default App;
