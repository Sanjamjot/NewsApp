
import Header from './Header'
import Home from './Home'
import { Outlet } from 'react-router'
import Search from './Search'
function App() {
  

  return (
    <>
      <Header/>
      <Outlet/>
    
    </>
  )
}
export default App
