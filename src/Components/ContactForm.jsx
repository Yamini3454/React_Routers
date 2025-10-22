import React from 'react'

const ContactForm = () => {
  return (
    <div>
      <input name='text' type="text" placeholder='Enter your first name'/><br/>
      <input name='text' type="text" placeholder='Enter your second name'/><br/>
      <input name='email' type="Email" placeholder='Enter your email'/><br/>
      <textarea name="message" id="message" placeholder='your message'></textarea><br/>
      <button>Submit</button>
    </div>
  )
}

export default ContactForm