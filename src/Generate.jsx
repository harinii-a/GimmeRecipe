import React from "react";
export default function Generate(props){

    function handlegeneratesubmit(event){
        event.preventDefault()
        
    }


    return(
        <>
        <div className="generate_container" onSubmit={handlegeneratesubmit}>
        <div className="generate1_container" >
            <h3>Ready for a recipe?</h3>
            <p>Generate a recipe from your list of ingredients.</p>
        </div>
        <button className="generate-btn" type="button" onClick={props.toggleState}>Generate Dish</button>
        </div>
        </>
    )
}