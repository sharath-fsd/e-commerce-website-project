import { useState } from 'react'
import TodoApp from './components/TodoApp'
import Home from './components/Home'
import Login from './components/Login'
import Products from './components/Products'
import SignUp from './components/SignUp'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import NewProduct from './components/NewProduct'

import {BrowserRouter as Router ,Routes ,Route,Link} from "react-router-dom"
import ProductList from './components/ProductList'
import ProductDetails from './components/ProductDetails'
import NavBar from './components/NavBar'
import NotFound from './components/NotFound'
import UpdateProduct from './components/UpdateProduct'
import WishList from './components/WishList'


if(!localStorage.getItem("cart")){

  localStorage.setItem( "cart" , JSON.stringify([]))/////////////////////////
}

// let datafromWeb =JSON.parse( localStorage.getItem("cart"))

// console.log(datafromWeb);

// localStorage.removeItem("cart")

function App() {

  let user = "sharath"
  const [count, setCount] = useState(0)

  return (
    <div className='app'>


      <Router>
      {/* <ol>
       
         
          <li> <Link to = "/"> Home </Link></li>
          <li> <Link to = "/products"> Products </Link></li>
          <li> <Link to = {`/login/${user}`}> Login </Link></li>
          <li> <Link to = "/Sing-up"> SignUp </Link></li>
          <li> <Link to = "/todo"> TodoApp </Link></li>
        
      </ol> */}

      <NavBar/>
        <Routes>
          <Route path='/' element ={<Home/>}/>
          <Route path="/products" element ={<Products />}> 
          <Route index element = {<ProductList/>}/>
          <Route path='list' element = {<ProductList/>}/>
          <Route path='details' element = {<ProductDetails/>}/>
          </Route> 
          
          <Route path='/login/:user' element ={<Login/>}/>
          <Route path='/Sing-up' element ={<SignUp/>}/>
          <Route path='/todo' element ={<TodoApp/>}/>
          <Route path='/newproduct' element ={<NewProduct/>}/>
          <Route path='/update/:id' element ={<UpdateProduct/>}/>
          <Route path='/wishlist' element ={<WishList/>}/>

          <Route path='*' element ={<NotFound/>}/>
        </Routes>
      </Router>
    </div>
  );
}

export default App
