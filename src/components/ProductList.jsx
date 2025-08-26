import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { Atom } from "react-loading-indicators";
import useFetch from "./custom-hook/useFetch";
import { MdAddShoppingCart } from "react-icons/md";
import { TbShoppingBagEdit } from "react-icons/tb";
import { MdFolderDelete } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { useDispatch , useSelector} from "react-redux";
import { addItem } from "../store/cartSlice";







const ProductList = () => {
  let navigate = useNavigate();
  // let [products, setproducts] = useState([]);
  // let [error ,setError] = useState("");
  // let [isLoading , setisLoading] = useState( true  )

  // useEffect(() => {
  //   fetch("http://localhost:4000/products", { method: "GET" })
  //     .then((response) => {
  //       if(response.ok){

  //         return response.json();
  //       }
  //       // console.log(response.ok);
  //       else{
  //         throw new Error ("Search proper Product")
  //       }

  //     })
  //     .then((data) => {
  //       setproducts(data);
  //     })
  //     .catch((error) => {
  //       setError(error.message);
  //     })
  //     .finally(()=>{
  //       setisLoading(false)
  //     })

  // }, []);

  let { products, error, isLoading, setproducts } = useFetch(
    "http://localhost:4000/products"
  );

  let handleDelete = (id) => {
    axios.delete(`http://localhost:4000/products/${id}`).then(() => {
      //////////////////////////////////////////////////////////////////////
      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
      }).then((result) => {
        if (result.isConfirmed) {
          Swal.fire({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success",
          });
        }
      }); ///////////////////////////////////////////////////////////////////

      let newProductList = products.filter((product) => product.id !== id);
      setproducts(newProductList);
    });
  };

  let dispatch  = useDispatch()

  let cartState = useSelector( (state) => { return state.cart })

  let addItemToCart = (product) => { 
  
    let chehckProduct = cartState.some( cartProduct => cartProduct.id === product.id ) ///some is work like logical OR oprator but this is used for Array

console.log(chehckProduct);

    if (!chehckProduct){

      dispatch(addItem(product))
       Swal.fire({
            title: "Success!",
            text: "Product Added Successfully",
            icon: "success",
          });
    }
    else{
       Swal.fire({
            title: "Oops!",
            text: "Product Already Added",
            icon: "error",
            footer : "<p> Add Some Other Product </p>",
          });
    }
  }

  if (isLoading) {
    return (
      <div>
        <center style={{ marginTop: "10%" }}>
          <Atom color={["#32cd32", "#327fcd", "#cd3235ff", "#32cacdff"]} />
        </center>
      </div>
    );
  }

  return (
    <div>
      <article>
        <p>To Create New Product</p>
        <Button
          onClick={() => {
            navigate("/newproduct");
          }}
        >
          {" "}
          Click Me!{" "}
        </Button>
      </article>
      <h1>Product List</h1>
      {products.length !== 0 && (
        <section className="products">
          {products.map((product) => (
            <Card
              key={product.id}
              style={{ width: "18rem" }}
              className="product"
            >
              <center>
                <Card.Img
                  variant="top"
                  src={product.image}
                  style={{ width: "9rem", height: "12rem" }}
                />
              </center>
              <Card.Body>
                <Card.Title>{product.title}</Card.Title>
                <Card.Text>${product.price}</Card.Text>
              </Card.Body>

              <Card.Footer
                style={{
                  display: "flex",
                  justifyContent: "space-evenly",
                  alignItems: "center",
                }}
              >
                <Button variant="primary" onClick={ () => {addItemToCart(product)}}>
                  <MdAddShoppingCart />
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    navigate(`/update/${product.id}`);
                  }}
                >
                  <TbShoppingBagEdit />
                </Button>
                <Button
                  variant="danger"
                  onClick={() => {
                    handleDelete(product.id);
                  }}
                >
                  <MdFolderDelete />{" "}
                </Button>
              </Card.Footer>
            </Card>
          ))}
        </section>
      )}
      {error && <p>{error}</p>}
    </div>
  );
};

export default ProductList;
