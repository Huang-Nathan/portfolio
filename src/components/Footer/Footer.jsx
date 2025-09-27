import React from "react";
import {FaFacebook, FaLinkedin,FaWhatsapp,FaInstagram} from "react-icons/fa"
import { MdEmail } from "react-icons/md";

const Footer = () => {

    // Smooth scroll function
    const handleScroll =(sectionId) =>{
        const section=document.getElementById(sectionId);
        if(section){
            section.scrollIntoView({behavior:"smooth"})
        }
    }
    return(
        <footer className="text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]">
            <div className="container mx-auto text-center">
                <h2 className="text-xl font-semibold text-[#8E354A]">
                    Nathan Huang
                </h2>
                {/* Navigation */}
                <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
                    {[
                        {name:"About", id:'about'},
                        {name:"Work", id:'work'},
                    ].map((item, index)=>(
                        <button
                        key={index}
                        onClick={()=>handleScroll(item.id)}
                        className="hover:text-[#8E354A] text-sm sm:text-base my-1"
                        >
                            {item.name}
                        </button>
                    ))
                    }

                </nav>

                {/* Social Link */}
                <div className="flex flex-wrap justify-center space-x-4 mt-6" >
                    {[
                        {icon:<FaLinkedin />, link:"https://www.linkedin.com/in/nathan-huang-atess/"},
                        {icon:<FaFacebook />, link:"https://www.facebook.com/profile.php?id=61561071711598"},
                        {icon:<FaWhatsapp />, link:"https://wa.me/8618037403043?text=Hello%20Nathan%2C%20I%20am%20interested%20in%20ESS%20solution."},
                        {icon:<FaInstagram />, link:"https://www.instagram.com/seenew_huang?igsh=ZHp3c3lodnBvN3Nh&utm_source=qr"},
                        {icon:<MdEmail />, link:"mailto:nathan.huang@atesspower.com"}
                    ].map((item, index)=>(
                        <a
                        key={index} 
                        href={item.link}
                        target='_blank'
                        rel="noopener noreferrer"
                        className="text-xl hover:text-[#8E354A] transition-transform transform hover:scale-110">
                            {item.icon}
                        </a>
                    ))}
                </div>

                {/* copyright */}
                <p className="text-sm text-gray-400 mt-6">
                    © 2025 Nathan Huang. All right reserved.
                </p>
            </div>
        </footer>
    )
}

export default Footer