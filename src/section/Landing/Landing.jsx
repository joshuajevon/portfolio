import React from 'react';
import "../../styles/section/_landing.scss";
import Profile from "../../assets/image/profile.svg"
import Github from "../../assets/icon/Landing/github.svg"
import Gmail from "../../assets/icon/Landing/gmail.svg"
import Instagram from "../../assets/icon/Landing/instagram.svg"
import Linkedin from "../../assets/icon/Landing/linkedin.svg"
import Button from "../../components/Button/Button.jsx"
import Typed from 'react-typed'
import cv from '../../assets/icon/Landing/cv.svg'
import ParticlesBackground from '../../components/Particles/ParticleBackground';
import { Bounce } from 'react-reveal';

const Landing = () => (
        <section className="landing-page" id="landing">
            <div className="landing-background">
                <ParticlesBackground/>
            </div>
            <div className="landing-container">
                <div className="landing-top">
                    <Bounce top>
                        <div className="landing-profile">
                            <img src={Profile} alt="Illustration of Joshua Jevon" />
                        </div>
                    </Bounce>
                    <div className="landing-description">
                        <p className="landing-eyebrow">SOFTWARE ENGINEERING <span /> SYSTEM INTEGRATION</p>
                        <div className="landing-name">
                            <h1>I'm Joshua Jevon Irawan<span className="landing-name-accent">.</span></h1>
                        </div>
                        <div className="landing-job">
                            <h2>
                                <Typed
                                    strings={[
                                        "IT Specialist @ PT. Bank Central Asia",
                                        "Software Engineer",
                                        "Backend Developer",
                                    ]}
                                    typeSpeed={75}
                                    backSpeed={45}
                                    loop
                                />
                            </h2>
                        </div>
                        <p className="landing-summary">
                            I build dependable software, APIs, and integrations—connecting
                            enterprise systems with practical automation.
                        </p>
                        <div className="landing-actions">
                            <Button image={cv} text="View my CV" link="https://drive.google.com/file/d/1AkUA34dEdaTmZuPyXnD8nGEVV7bh095S/view?usp=sharing"/>
                            <a className="landing-project-link" href="#projects">Explore projects <span aria-hidden="true">↘</span></a>
                        </div>
                        <div className="landing-social-media" aria-label="Social profiles">
                            <a target="_blank" rel="noreferrer" aria-label="LinkedIn" href="https://www.linkedin.com/in/joshua-jevon-irawan/">
                                <img src={Linkedin} alt="LinkedIn" />
                            </a>
                            <a target="_blank" rel="noreferrer" aria-label="GitHub" href="https://github.com/joshuajevon">
                                <img src={Github} alt="Github" />
                            </a>
                            <a target="_blank" rel="noreferrer" aria-label="Instagram" href="https://www.instagram.com/joshua.jevon/">
                                <img src={Instagram} alt="Instagram" />
                            </a>
                            <a target="_blank" rel="noreferrer" aria-label="Email" href="mailto:joshuajevon05@gmail.com">
                                <img src={Gmail} alt="Gmail" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>  
        </section>
);

export default Landing;