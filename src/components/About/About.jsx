import React from "react";
import Tilt from "react-parallax-tilt";
import ReactTypingEffect from "react-typing-effect";
import profileImage from "../../assets/pics/main/HQ.jpg";

const About = () => {
    return(
        <section
        id="about"
        className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32">
            <div className="flex flex-col-reverse md:flex-row justify-between items-center">
                {/* Left side */}
                <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
                {/* Greeting */}
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-2 leading-tight">
                    Hi, I'm
                </h1>
                {/* Name */}
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
                    Nathan Huang
                </h2>

                {/* What we do */}
                <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-red-500 mb-4 leading-tight">
                    <span className="text-white">
                        We provide ESS Solution
                    </span>
                </h3>
                {/* About me */}
                <p className="text-base sm:text-lg md:text-lg text-gray-500 mb-10 mt-8 leading-relaxed">
                    I'm a sales manager at ATESS with over 2 years of experience in Energy Storage System. My focus areas are Africa and Europe.
                </p>
                {/* Meeting Schedule */}
                <a 
                href="https://calendar.app.google/5KzdTGBU4S4QHhmP7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-white py-3 px-8 rounded-full mt-5 font-bold transition duration-300 transform hover:scale-105"
                style={{
                    background:'linear-gradient(90deg, #64363C, #8E354A)',
                    boxShadow:'0 0 2px #8E354A, 0 0 2px #8E354A, 0 0 40px #8E354A',
                }}
                >
                    Schedule Online-Meeting
                </a>
                </div>

                {/* Right side */}
                <div className="md:w-1/2 flex justify-center md:justify-end">
                <Tilt 
                className="w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-[#8E354A] rounded-full"
                tiltMaxAngleX={20}
                tiltMaxAngleY={20}
                perspective={1000}
                scale={1.05}
                transitionSpeed={1000}
                gyroscope={true}>
                    <img src={profileImage} alt="nathan Huang" className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(100,54,60,0.5)]"/>
                </Tilt>
                </div>
            </div>
        </section>
    )
}

export default About