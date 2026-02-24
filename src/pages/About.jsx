import React from 'react'
import NewSection from '../components/NewSection'
import Button from '../components/Button'

const About = () => {
  const test1 = () => {
    alert("I am Success color")
  }

  const test2 = () => {
    alert("I am Warning color")
  }

  const test3 = () => {
    alert("I am Info color")
  }

  return (
    <>
        <NewSection/>

        <Button title="Sign in" color="btn btn-success" padding="px-2 py-3" test={test1}/>
        <Button color="btn btn-warning" padding="px-2 py-3" title="Sign Out" test={test2}/>
        <Button color="btn btn-info" padding="px-2 py-3" title="Sign In Out" test={test3}/>
    </>
  )
}

export default About