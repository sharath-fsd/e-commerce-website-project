import React from 'react'
import useFetch from './custom-hook/useFetch'
import {Atom} from "react-loading-indicators";



const Home = () => {

  let {products,isLoading} = useFetch("http://localhost:4000/products")

   if (isLoading ){
    return(
      <div>
        <center style={{marginTop:"10%"}}>

        <Atom color={["#32cd32", "#327fcd", "#cd3235ff", "#32cacdff",]} />
        </center>
      </div>
    )
  }
  return (

    <div>
      <h1> Home - Total Products {products.length}</h1>
    </div>
  )
}

export default Home