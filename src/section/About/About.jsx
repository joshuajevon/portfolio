import React from "react";
import "../../styles/section/_about.scss";
import Jos from "../../assets/image/jos.svg";
import AboutIcon from "../../assets/icon/About/about.svg";
import Code from "../../assets/icon/About/code.svg";
import Fan from "../../assets/icon/About/fan.svg";
import { Fade } from "react-reveal";

const About = () => (
    <section className="about-page" id="about" aria-labelledby="about-title">
        <div className="about-container">
            <header className="about-top">
                <div className="about-title">
                    <img src={AboutIcon} alt="" aria-hidden="true" />
                    <div>
                        <p className="about-eyebrow">GET TO KNOW ME</p>
                        <h1 id="about-title">About <span>Me</span></h1>
                    </div>
                </div>
                <img className="about-fan" src={Fan} alt="" aria-hidden="true" />
            </header>

            <div className="about-card">
                <Fade left>
                    <div className="about-copy">
                        <p className="about-lead">
                            I'm Joshua Jevon Irawan, an IT professional with a Computer Science
                            background and hands-on experience at Bank Central Asia (BCA).
                        </p>
                        <p>
                            I specialize in software development, enterprise system integration,
                            and operational automation. My work includes building APIs and web
                            and Android applications, integrating communication platforms and
                            SDKs, and supporting CI/CD, system monitoring, and technical
                            troubleshooting.
                        </p>
                        <p>
                            I enjoy learning across software engineering and technology. Explore
                            my projects to see some of the solutions I've worked on.
                        </p>

                        <ul className="about-skills" aria-label="Technology experience">
                            <li>React</li>
                            <li>Express.js</li>
                            <li>Spring Boot</li>
                            <li>PostgreSQL</li>
                            <li>JavaScript</li>
                        </ul>
                    </div>
                </Fade>

                <Fade right>
                    <div className="about-visual">
                        <div className="about-portrait">
                            <img src={Jos} alt="Illustration of Joshua Jevon Irawan" />
                        </div>
                        <div className="about-code">
                            <img src={Code} alt="" aria-hidden="true" />
                        </div>
                        <div className="about-note">
                            <span>MY APPROACH</span>
                            <strong>Thoughtful solutions, built to work.</strong>
                        </div>
                    </div>
                </Fade>
            </div>
        </div>
    </section>
);

export default About;
