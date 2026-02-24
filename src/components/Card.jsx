import React from 'react'
import style from "./Card.module.css";
import { ToastContainer, toast, Flip } from 'react-toastify';


const Card = ({imgUrl, altImg, title, description, crossedPrice}) => {
    const log = () => {
        // console.log(title);
        // alert()
        toast.info(`My name is ${title} and I cost ${description} now. The initial price was ${crossedPrice}.`, {
        position: "top-right",
        autoClose: 1000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: 1,
        theme: "colored",
        transition: Flip,
        });
    }
    

    return (
        <>
            <div className={`px-3 py-3 cards`} style={{width: '15%'}} >
                <img src={imgUrl} className="cardImg card-img-top" alt={altImg}/>
                <div className="">
                    <h5 className="card-title my-3">{title}</h5>
                    <p className="card-text mb-1">{description}</p>
                    <p className='text-decoration-line-through' style={{color: "#75757a"}}>{crossedPrice}</p>
                    <button id='btn' className={`btn btn-success px-2 py-3 button`} onClick={log}>Add to Cart</button>
                </div>
            </div>
        </>
    )
}

export default Card