import React from 'react'

const Button = ({padding, color, test, title}) => {
    return (
        <>
            <button className={`${padding} ${color}`} onClick={test}>{title}</button>
        </>
    )
}

export default Button