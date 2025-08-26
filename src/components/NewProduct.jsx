import React from "react";
import { Button, Grid, Paper, ratingClasses, TextField, Typography } from "@mui/material";
import { useState } from "react";

const NewProduct = () => {
  let paperStyel = {
    width: 400,
    margin: "20px auto",
    padding: "20px",
  };

  // {
  //     "id": 1,
  //     "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
  //     "price": 109.95,
  //     "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
  //     "category": "men's clothing",
  //     "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
  //     "rating": {
  //       "rate": 3.9,
  //       "count": 120
  //     }

  let [newProduct, setNewProduct] = useState({
    title:"",
    price:5000,
    description:
      "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    category:"",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    rating:{
      rate:0,
      count:0,
    },
  });

  let handelChange = (e)=> {
    // console.log(e.target.value);
    // console.log(e.target.name);

    let {value,name} = e.target

    let fieldName= name.split("rating.")[1]

   
    if( name.includes( "rating." )){

        setNewProduct({
            ...newProduct,
            rating : {...newProduct.rating,
              [fieldName]:value
            }

       } )
    }
    else{
          setNewProduct({
            ...newProduct,
            [name]: value
          })

    }
    

    
  }

  let handleAdd = (e)=>{
    e.preventDefault()
    fetch ("http://localhost:4000/products",{
      method : "POST",
      headers:{
        "Content-Type" : "application/json"
      },
      body :JSON.stringify( newProduct ) // this all are impartant to if u use to fetch method useing to post the data
    })
    .then(()=>{
      alert("Data Added Successfully")
      setNewProduct({
         title:"",
    price:5000,
    description:
      "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    category:"",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    rating:{
      rate:0,
      count:0,
    }, 

      })
    }) 
  }
   
console.log(newProduct);



  return (
    <Paper elevation={20} style={paperStyel}>
      <Typography variant="h5" textAlign={"center"}>
        Create New Product
      </Typography>
      <Grid component="form" style={{ display: "grid", gap: "20px" }} onSubmit={handleAdd}>
        <TextField
          value={newProduct.title}
          name="title"
          label="Title"
          variant="outlined"
          fullWidth
          required
          onChange={handelChange}
        />
        <TextField
          value={newProduct.category}
          name="category"
          label="Category"
          variant="outlined"
          fullWidth
          onChange={handelChange}
        />
        <Grid container spacing={2}>
          <Grid size={6}>
            <TextField
              value={newProduct.rating.rate}
              name="rating.rate"
              type="number"
              label="Rate"
              variant="outlined"
              onChange={handelChange}
            />
          </Grid>

          <Grid size={6}>
            <TextField
              value={newProduct.rating.count}
              name="rating.count"
              type="number"
              label="Count"
              variant="outlined"
              onChange={handelChange}
            />
          </Grid>
        </Grid>
        <Button type="submit" variant="contained" fullWidth >
          Add
        </Button>
      </Grid>
    </Paper>
  );
};

export default NewProduct;
