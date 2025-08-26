

import React, { useState } from "react";

import { CiTrash } from "react-icons/ci";
import { LiaEditSolid } from "react-icons/lia";

const TodoApp = ({ user }) => {
  let [items, setItem] = useState([
    { id: "1", label: "Html & Css", checked: true },
    { id: "2", label: "JS", checked: true }, 
    { id: "3", label: "Ract ", checked: false },
  ]);
    let [newItem , setNewItem ] = useState( "" )
    let [isEditing , setIsEditing] = useState (false )

    let handelChecked = (id) => { 
      let newListItem = items.map( (item) => { return item.id === id ? {...item, checked : !item.checked} : item } )

      setItem(newListItem)
     }

     let handelupdate = () =>{ 
      setIsEditing(true)
     }

  return <main>

    <div>
    <input
     type="text"
     value={newItem}
     placeholder="Add New Item"
     onChange={  ( e) => {setNewItem(e.target.value);
     }}

    />
    <button> {isEditing ? "Save" : "Add"}</button>
  </div>

  <ul>{
    items.map( (item)=> {
      return(
        <li key={item.id} className="items">
          <input type="checkbox" checked = {item.checked} onChange={ () => handelChecked (item.id)} />

          <label> {item.label}</label>
          <LiaEditSolid role="button" tabIndex={0} onClick={ handelupdate }/>

          
          <CiTrash role="button" tabIndex={0}/>
        </li>
      )
      
    })
  }
  </ul>
  </main>;
};




export default TodoApp