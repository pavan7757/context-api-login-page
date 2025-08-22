
import './App.css'
import Login from './components/login'
import Profile from './components/profile'
import UserContextProvider from './context/usercontextprovider'


function App() {
  return (
    <UserContextProvider>
      <h1>welcome please login in website</h1>
      <Login />
      <Profile />
    </UserContextProvider>
  )
}

export default App
