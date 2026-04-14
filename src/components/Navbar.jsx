import React from 'react'
import myLogo from "../assets/logo.png"
import Naira from "../assets/NG.png"
import dropDown from "../assets/dropdown.png"

const Navbar = () => {
    return (
        <>
            <div className='navbar-div'>
                <img src={myLogo} style={{width:"140px"}} alt="" />
                <ul style={{listStyle: "none", fontSize: "18px", fontWeight: 400}}>
                    <li style={{display:"inline-block", marginLeft: "50px", cursor: "pointer"}}>Personal</li>
                    <li style={{display:"inline-block", marginLeft: "50px", cursor: "pointer"}}>Business</li>
                    <li style={{display:"inline-block", marginLeft: "50px", cursor: "pointer"}}>Company</li>
                    <li style={{display:"inline-block", marginLeft: "50px", cursor: "pointer"}}>Developers</li>
                    <li style={{display:"inline-block", marginLeft: "50px", cursor: "pointer"}}>Pricing</li>
                </ul>
                <button style={{padding: "10px 20px", borderRadius: "30px", backgroundColor: "#6d46db", border: "none", color: "white"}}>Log in</button>
                <div style={{fontSize: "18px", display: "flex", alignItems: "center", gap: "32px", padding: "10px 20px", borderRadius: "30px", backgroundColor: "#f7f7fb", border: "none",}}>
                    <div>
                        <img src={Naira} style={{width:"20px", marginRight: "10px"}} alt="" />
                        Nigeria
                    </div>
                    <img src={dropDown} alt="" style={{width:"20px"}}/>
                </div>
            </div>
        </>
    )
}

export default Navbar