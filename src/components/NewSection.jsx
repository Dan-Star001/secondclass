import React from 'react'

const NewSection = () => {
    let myName = "Adedayo";
    let myProfession = "Developer"
    let myAge = 29

    const increase = () => {
        myAge++ 
        console.log(`I am ${myAge} today`)
        document.getElementById("show2").innerHTML = `I am ${myAge} today`;
    }

    const clickMe = (num) => {
        let display = `${num} is an even number`
        console.log(display);
        document.getElementById("show").innerHTML = display
        
    }


    return (
        <>
            <div className='card bg-body-secondary w-50 mx-auto text-center my-2 py-2'>
                <h1>My name is {myName}</h1>
                <h2>I am {myAge} years old</h2>
                <h3>I am a {myProfession}</h3>
                <button className='btn btn-outline-primary w-50 mx-auto my-4' onClick={increase}>Check</button>
                <button className='btn btn-outline-primary w-50 mx-auto my-4' onClick={()=>clickMe(12)}>Check</button>
                <div id="show" className='fs-3 fw-bold'> </div>
                <div id='show2'></div>
            </div>
        </>
    )
}

export default NewSection