import React, { useRef } from "react";
import emailjs from "emailjs-com";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "your_service_id",
        "your_template_id",
        form.current,
        "your_public_key"
      )
      .then(
        (result) => {
          alert("Message Sent Successfully ✅");
          console.log(result.text);
          form.current.reset();
        },
        (error) => {
          alert("Failed to send message ❌");
          console.log(error.text);
        }
      );
  };

  return (
    <div
      className='text-center p-6 py-20 lg:px-32 w-full overflow-hidden'
      id='Contact'
    >
      <h1 className='text-2xl sm:text-4xl font-bold mb-6 text-center'>
        Contact{" "}
        <span className='underline underline-offset-4 decoration-1 font-light'>
          With Us
        </span>
      </h1>
      <p className='text-center text-gray-500 mb-12 max-w-80 mx-auto'>
        Ready to make a Move? Let's Build Your Future Together
      </p>

      <form
        ref={form}
        onSubmit={sendEmail}
        className='max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-8'
      >
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 mb-4'>
          <input
            type='text'
            name='user_name'
            placeholder='Your Name'
            required
            className='w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400'
          />
          <input
            type='email'
            name='user_email'
            placeholder='Your Email'
            required
            className='w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400'
          />
        </div>

        <div className='mb-4'>
          <textarea
            name='message'
            rows='5'
            placeholder='Message'
            required
            className='w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400'
          ></textarea>
        </div>

        <button
          type='submit'
          className='w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition'
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
