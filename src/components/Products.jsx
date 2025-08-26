import React from 'react'
import {Link, Outlet } from 'react-router-dom'
import Button from 'react-bootstrap/Button';



const Products = () => {




////////////////////////////////////////////////////////////////////////////
// let [count , setcount ] = useState(1)
// let [count1 , setcount1 ] = useState(1)

// // useEffect(  () => {
// //   console.log("This Will run After every render ");
  
// // }  )

// /////////////////////////////
 
// // useEffect(  () => {
// //   console.log("This Will run only on intial render ");
  
// // } ,[] )
// useEffect(  () => {
//   console.log("This Will run only on dependency change ");
  
// } ,[count] )

// ///////////////////////////////////
// // useEffect(  () => {
// //   console.log("This Will run only on dependency change ");
  
// // } ,[count,count1] )
// ////////////////////////////////////////////
// useEffect(  () => {
//   console.log("This Will run only on dependency change : " +count1);
  
// } ,[count1] )


// console.log(" Intail Render ");

///////////////////////////////////////////////////////////////////////////////////////////this is removed frome this Epsoide 


  return (
    <div>

     {/* <h1> Products-{count}-{count1}  </h1>
     <Button variant="primary" onClick={()=> {setcount(count+1)}}> Increase </Button>
     <Button variant="primary" onClick={()=> {setcount1(count1+1)}}> Increase1 </Button>
     <Link to="list">List</Link>
     <Link to="details">Details</Link> ///////////////this also romoved */ }

      
      <Outlet/>
    </div>
  )
}

export default Products