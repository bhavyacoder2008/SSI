import React from 'react'
import { useForm  } from 'react-hook-form'
import { useNavigate } from 'react-router-dom';
import emailjs from "@emailjs/browser"

export default function Contact() {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;


  const SubmittedForm = async(data) => {
    try{
      await emailjs.send(
        import.meta.env.VITE_EMAIL_SERVICE_ID,
        import.meta.env.VITE_EMAIL_TEMPLATE_ID,
        {
          name : data.name,
          email : data.email,
          message : data.message
        },
        import.meta.env.VITE_EMAIL_PUBLIC_KEY
      );
      console.log("message sent successfully")
    }catch(error){
      console.log(error)
    }
  }
  const {register , handleSubmit, watch , formState : {errors,isSubmitting}} = useForm()
  return (
    <div className='form'>
      <h1>Inquiry</h1>      
      <form onSubmit={handleSubmit(SubmittedForm)}>
        <label>Name : </label>
        <input type="text" className = "name" placeholder='Enter your name' {...register("name" , {required : "Name is required}"})}/>
        {errors.name && <p className='error-messages'>*{errors.name.message}</p>}
        <br />
        <label htmlFor="">E-mail : </label>
        <input type="text" className='email' placeholder='Enter your E-mail' {...register("email" , {required : "E-mail is required",pattern : {value : emailRegex , message:"Invalid e-mail"}})}/>
        <br />
        {errors.email && <> <p className='error-messages'>*{errors.email.message}</p></>}
        Message <br />
        <textarea type="text" id="msg" placeholder='Type your message' {...register("message" , {required:"Please write a message"})}/>
        {errors.message && <p className='error-messages'>*{errors.message.message}</p>}
        <br />
        <button className='send' type='submit' disabled = {isSubmitting}>{isSubmitting ? <>Sending</>:<>Send →</>}</button>

      </form>
    </div>
  )
}
