import React from "react";
import chefimg from '/src/assets/images/chef.png';


export default function Header() {

  return (
    <>
    
      <div className="chef-image-container">
        <h1>GimmeRecipe</h1>
        <img src={chefimg} alt="Chef" className="chef-image" />
      </div>

      <div className="line"></div>
      
    </>
  )
}

