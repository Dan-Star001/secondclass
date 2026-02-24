import React from 'react'
import { useFormik } from 'formik'
import * as yup from 'yup'

const Forms = () => {
    let formik = useFormik({
        initialValues: {
            firstName: '',
            lastName: '',
            email: '',
            password: ''
        },
        onSubmit: (values) => {
            console.log(values);
        },
        validationSchema: yup.object({
            firstName: yup.string("Input your First Name").required("First Name is Required"),
            lastName: yup.string("Input your Last Name").required("Last Name is Required"),
            email: yup.string("Input your email").required("Email is required").email("Email must be valid"),
            password: yup.string("Fill in your password").required("Password is required")
        })
    });
    

    return (
        <>
            <h1>Form Components</h1>
            <input type="text" name="firstName" onChange={formik.handleChange} onBlur={formik.handleBlur}/>
            {formik.touched.firstName && formik.errors.firstName ? <tt className="alert alert-danger">{formik.errors.firstName}</tt> : ""}
            <input type="text" name="lastName" onChange={formik.handleChange} onBlur={formik.handleBlur}/>
            {formik.touched.lastName && formik.errors.lastName ? <tt className="bg-danger text-light">{formik.errors.lastName}</tt> : ""}
            <input type="text" name="email" onChange={formik.handleChange} onBlur={formik.handleBlur}/>
            {formik.touched.email && formik.errors.email ? <tt className="bg-danger text-light">{formik.errors.email}</tt> : ""}
            <input type="text" name="password" onChange={formik.handleChange} onBlur={formik.handleBlur}/>
            {formik.touched.password && formik.errors.password ? <tt className="bg-danger text-light">{formik.errors.password}</tt> : ""}
            <button type='button' onClick={formik.handleSubmit} >Submit</button>
        </>
    )
}

export default Forms