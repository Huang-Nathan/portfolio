import React, { useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailjs from '@emailjs/browser';


const Contact = () => {

    const form =useRef();
    const [isSent, SetIsSent] = useState(false);

    const sendEmail= (e) =>{
        e.preventDefault();

        emailjs
        .sendForm(
        "service_v8jjwtm",
        "template_36b4wzf",
        form.current,
        "ZYsf-NxgoNL2n4A0l"
        )
        .then(
            ()=>{
                SetIsSent(true);
                form.current.reset();
                toast.success("Message Sent Successfully!",{
                    position:"top-center",
                    autoClose: 3000,
                    hideProgressBar: true,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    theme: 'dark',
                });
            },
            (error) =>{
                toast.error(`Error Sending Message:${ error.text|| error}`);
                toast.error("Failed to send message, please try again.",{
                    position:"top-center",
                    autoClose: 3000,
                    hideProgressBar: true,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    theme: 'dark',
                });
            }
        )

    }

    return(
        <section
        id="contact"
        className="flex flex-col items-center justify-center px-[12vw] md:px-[7vw] lg:px-[20vw]">

            <ToastContainer />
            {/* Contact Title */}
            <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-white">Contact</h2>
                <div className="w-32 h-1 bg-[#8E354A] mx-auto mt-4"></div>
                <p className="text-gray-500 mt-4 text-lg font-semibold">I'd love to hear from you for any opportunity or question!</p>
            </div>

            {/* Contact Form */}
            <div className="mt-8 w-full max-w-md bg-[#0d081f] p-6 rounded-lg shadow-lg border border-gray-700">
                <h3 className="text-xl font-semibold text-white text-center">
                    Connect with Me
                </h3>

                <form ref={form} onSubmit={sendEmail} className="mt-4 flex flex-col space-y-4">
                    <input type="email" name="user_email" placeholder="Your Email" required
                    className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-[#8E354A]" />
                    <input type="text" name="user_name" placeholder="Your Name" required
                    className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-[#8E354A]" />
                    <input type="text" name="subject" placeholder="Subject" required
                    className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-[#8E354A]" />
                    <textarea name="message" placeholder="What's your question?" rows="4"
                    className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-[#8E354A]"></textarea>

                    {/* Send Button */}
                    <button type="submit" className="w-full bg-gradient-to-r from-[#8E354A] to-[#64363C] py-3 font-semibold rounded-md hover:opacity-90 transition">
                        Send
                    </button>
                </form>
            </div>
        </section>
    )
}

export default Contact