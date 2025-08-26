import { useState } from "react";
import { useEffect } from "react";
import axios from "axios"

//axios is use to its already convert in to json to normal 



function useFetch(url) {
  let [products, setproducts] = useState([]);
  let [error,setError] = useState("");
  let [isLoading , setisLoading] = useState( true )

  useEffect( ()=> {
    let fetchApi = async() => {
        try{
            // let response = await fetch(url)

            let response = await axios.get(url)

            setproducts(response.data);
            
             
            // if(response.ok){

            //     let data = await response.json() 

            //     setproducts(data)
            // }
            // else{

            //     throw new Error (" Data Not Found ")
            // }
        }
        catch(error) {
          
            
            setError(error.message)

        }
        finally{

        setisLoading(false)

        }
    }
    fetchApi();
  },[])
  return{products,error,isLoading , setproducts}
}

export default useFetch;