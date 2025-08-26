import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { MdFolderDelete } from "react-icons/md";
import { removeItem } from '../store/cartSlice';
 
const WishList = () => {

let cartProducts = useSelector( (state) => {return state.cart} )

let dispatch = useDispatch()
let handleDelete =(redduxItemID)=>{
    dispatch(removeItem(redduxItemID))
}
  return (
       <div>
      {/* <article>
        <p>To Create New Product</p>
        <Button
          onClick={() => {
            navigate("/newproduct");
          }}
        >
          {" "}
          Click Me!{" "}
        </Button>
      </article> */}
      
      {cartProducts.length !== 0 ? (
        <section className="products">
          {cartProducts.map((product) => (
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
                {/* <Button variant="primary" onClick={ () => {addItemToCart(product)}}>
                  <MdAddShoppingCart />
                </Button> */}
                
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
      ) : 
      <h1> Add Something In Cart</h1>
    }
      {/* {error && <p>{error}</p>} */}
    </div>
  )
}

export default WishList