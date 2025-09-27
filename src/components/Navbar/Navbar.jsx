import React, { use, useEffect, useState } from "react";
import { ImCross } from "react-icons/im";
import { IoMdMenu } from "react-icons/io";
import {FaFacebook, FaLinkedin,FaWhatsapp,FaInstagram} from "react-icons/fa"
import { MdEmail } from "react-icons/md";

const Navbar = () => {

    const[IsOpen, SetIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("");
    const [isScrolled, setIsScrolled] = useState(false)

    // check scroll and change navbar background
    useEffect(()=>{
        const handleScroll = () =>{
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return() =>window.removeEventListener("scroll", handleScroll); 
    }, []);


    // Smooth scroll function
    const handleMenuItemClick =(sectionId) =>{
        setActiveSection(sectionId);
        SetIsOpen(false);

        const element = document.getElementById(sectionId);
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
             }
    };

    const menuItems = [
        {id:"about", label:"About"},
        {id:"work", label:"Work"},
    ]
    return(
        <nav className={`fixed top-0 w-full z-50 transition duration-300 px-[7vw] md:px-[7vw] lg:px-[20vw] ${
           isScrolled ? "bg-[#050414] bg-opacity-50 backdrop-blur-md shadow-md": "bg-transparent"
        }`}>
            <div className="text-white py-5 flex justify-between items-center">

                {/* Logo */}
                <div className="text-lg font-semibold cursor-pointer">
                    <span className="text-white">Nathan </span>
                    <span className="text-white"> Huang</span>
                </div>


                {/* Desktop Menu */}
                <ul className="hidden md:flex space-x-8 text-gray-300">
                    {menuItems.map((item) => (
                        <li key={item.id} className={`cursor-pointer hover:text-[#8E354A] ${
                            activeSection === item.id? "text-[#8E354A]":""
                        }`}>
                            <button onClick={()=> handleMenuItemClick(item.id)}>
                                {item.label}
                            </button>
                        </li>
                
                ))}
                </ul>

                {/* Social Media Icons */}
                <div className="hidden md:flex space-x-4" >
                    <a 
                    href="https://www.linkedin.com/in/nathan-huang-atess/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-[#8E354A]"
                    >
                        <FaLinkedin size={24}/>
                    </a>

                    <a 
                    href="https://www.facebook.com/profile.php?id=61561071711598"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-[#8E354A]"
                    >
                        <FaFacebook size={24}/>
                    </a>

                    <a 
                    href="https://wa.me/8618037403043?text=Hello%20Nathan%2C%20I%20am%20interested%20in%20ESS%20solution.
"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-[#8E354A]"
                    >
                        <FaWhatsapp size={24}/>
                    </a>

                    <a 
                    href="https://www.instagram.com/seenew_huang?igsh=ZHp3c3lodnBvN3Nh&utm_source=qr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-[#8E354A]"
                    >
                        <FaInstagram size={24}/>
                    </a>

                    <a 
                    href="mailto:nathan.huang@atesspower.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-[#8E354A]"
                    >
                        <MdEmail size={24}/>
                    </a>
                </div>

                {/* Mobile Menu Icons */}
                <div className="md:hidden">
                    {
                        IsOpen ? (
                            <ImCross className="text-3xl text-[#8E354A] cursor-pointer"
                            onClick = {() => SetIsOpen(false)} />
                        ): (
                            <IoMdMenu className="text-3xl text-[#8E354A] cursor-pointer"
                            onClick={() => SetIsOpen(true)} />
                        )
                    }

                </div>
            </div>
            
            {/* mobile menu items */}
            {IsOpen &&(
                <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-4/5 bg-[#050414] bg-opacity-50 backdrop-blur-lg z-50 rounded-lg shadow-lg">
                    <ul className="flex flex-col items-center space-y-4 text-gray-300">
                        {menuItems.map((item) => (
                            <li key={item.id} className={`cursor-pointer hover:text-white ${activeSection === item.id ? "text-[#8E354A]": ""
                            }`}>
                                <button onClick={()=> handleMenuItemClick(item.id)}>
                                    {item.label}
                                </button>
                            </li>
                        ))}
                        <div className="flex space-x-4">
                            <a 
                    href="https://www.linkedin.com/in/nathan-huang-atess/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white"
                    >
                        <FaLinkedin size={24}/>
                    </a>

                    <a 
                    href="https://www.facebook.com/profile.php?id=61561071711598"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white"
                    >
                        <FaFacebook size={24}/>
                    </a>

                    <a 
                    href="https://wa.me/8618037403043?text=Hello%20Nathan%2C%20I%20am%20interested%20in%20ESS%20solution.
"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white]"
                    >
                        <FaWhatsapp size={24}/>
                    </a>

                    <a 
                    href="https://www.instagram.com/seenew_huang?igsh=ZHp3c3lodnBvN3Nh&utm_source=qr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-[#8E354A]"
                    >
                        <FaInstagram size={24}/>
                    </a>

                    <a 
                    href="mailto:nathan.huang@atesspower.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-[#8E354A]"
                    >
                        <MdEmail size={24}/>
                    </a>
                        </div>
                    </ul>
                </div>
            )}
        </nav>
    )
}

export default Navbar