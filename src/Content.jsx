import React from 'react';
import { useState } from 'react';
import Generate from './Generate';
import Show from './Show';
import {  getRecipeFromLLM } from "./ai"

export default function Content(){


    const[recipe, setStatee] = useState(" ")

    const [arr , setVal] = useState(["all the main spices", "tomato paste"])

    const [loading, setLoad] = useState(false)
    
    async function toggleState(){
        setLoad(true)
        const recipedata = await getRecipeFromLLM(arr)
        setStatee(recipedata)
        setLoad(false)
    }


    const handlesubmit = (event) =>{
        event.preventDefault()
        
        const data = new FormData(event.target)
        const val =data.get('item')
        if (!val.trim()) return;
        event.target.reset()

        setVal((prevVal)=>([...prevVal , val]))
    }

    return(
        <>
        <form className='form-box' onSubmit={handlesubmit}>
            <input type='text' name='item' placeholder='eg. Cheese' className='input' />
            <button type="submit" value="+ Add item" className='input-btn'>+ Add item</button> 
            
        </form>
        
        {arr.length>0 && <h2 className='ingredientfont'>Ingredients in hand are</h2>}

        <ul className='listdisplay'>
            {arr.map((value,index)=>(  
                <li key={index}>{value}</li>
            ))}

        </ul>


        {arr.length > 3 && <Generate toggleState={toggleState}/>} 
        {loading && (<div className="loader"></div>)}

        {!loading && recipe && <Show recipe={recipe}/>}

        </>
    )
}