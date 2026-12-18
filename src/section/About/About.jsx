import React from "react";
import "../../styles/section/_about.scss";
import Jos from "../../assets/image/jos.svg";
import AboutIcon from "../../assets/icon/About/about.svg"
import Code from "../../assets/icon/About/code.svg"
import Fan from "../../assets/icon/About/fan.svg"
import {Fade} from 'react-reveal'

const About = () => {
    return(
        <section className="about-page" id="about">
            <div className="about-container">
                <div className="about-top">
                    <h1></h1>
                    <div className="title">
                        <img src={AboutIcon} alt="" />
                        <h1>About Me</h1>
                    </div>
                    <div className="right">
                        <img src={Fan} alt="" />
                    </div>
                </div>
                    <div className="about-mid">
                        <Fade left >
                            <div className="description">
                                <p>
                                    Welcome to my Portofolio Website! My name is Joshua Jevon Irawan, IT professional with a Computer Science background and hands-on experience at Bank Central Asia (BCA), specializing in software development, enterprise system integration, and operational automation. Skilled in developing APIs, web and Android applications, with experience integrating enterprise communication platforms and SDKs. Proficient in Express.js, Vue Js, React Js, Spring Boot, JavaScript, PostgreSQL, and PostGIS, with practical experience in Jenkins-based CI/CD, system monitoring, and technical troubleshooting. Adaptable and analytical, with strong problem-solving skills and the ability to collaborate across teams to deliver effective solutions.
                                </p>
                                <br/>
                                <p>
                                    However, I eager to learn software engineering in general and other knowledge within the field of technology. Feel free to explore the projects I have worked on and the creations I have made.
                                </p>
                            </div>
                        </Fade>
                        <Fade right>
                            <img src={Jos} alt="" />
                        </Fade>
                    </div>
                <div className="about-bottom">
                    <img src={Code} alt="" />
                </div>
            </div>
        </section>
    );
};

export default About;