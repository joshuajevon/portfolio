import React, { useState } from "react";
import "../../styles/section/_experience.scss";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { FaArrowRight, FaArrowLeft, FaNetworkWired } from "react-icons/fa";
import { EffectCoverflow, Pagination, Navigation } from "swiper/modules";
import { Fade } from "react-reveal";

import bcaExp from "../../assets/image/experience/bca1.png";
import bcaExp2 from "../../assets/image/experience/bca2.jpg";
import bcaExp3 from "../../assets/image/experience/bca3.jpeg";
import bcaExp4 from "../../assets/image/experience/bca4.jpeg";
import bnccExp from "../../assets/image/experience/bncc.png";
import bnccExp2 from "../../assets/image/experience/bncc2.jpg";
import tvkomExp from "../../assets/image/experience/tvkom.png";
import tvkomExp2 from "../../assets/image/experience/tvkom2.jpg";
import prae from "../../assets/image/experience/prae.png";
import prae2 from "../../assets/image/experience/prae2.png";
import freelance from "../../assets/image/experience/freelance.png";
import freelance2 from "../../assets/image/experience/freelance2.png";

const experienceData = [
    {
        company: "PT. Bank Central Asia TBK (BCA)",
        entries: [
            { image: bcaExp3, label: "IT Specialist | Software Engineer" },
            { image: bcaExp4, label: "Sep 2025 - Present" },
        ],
        description:
            "Developing and supporting APIs, enterprise integrations, and operational automation in a banking environment.",
    },
    {
        company: "PT. Bank Central Asia TBK (BCA)",
        entries: [
            { image: bcaExp2, label: "Application Developer Intern" },
            { image: bcaExp, label: "Feb 2024 - May 2025" },
        ],
        description:
            "Contributed to developing a bond application support system, including its API and web components.",
    },
    {
        company: "Bina Nusantara Computer Club (BNCC)",
        entries: [
            { image: bnccExp2, label: "Activist & RnD Staff 34" },
            { image: bnccExp, label: "Oct 2021 - Feb 2024" },
        ],
        description:
            "Participated in BNCC activities as an activist and research-and-development staff member.",
    },
    {
        company: "Webcreativs",
        entries: [
            { image: freelance2, label: "Freelance Software House" },
            { image: freelance, label: "May 2023 - Feb 2024" },
        ],
        description:
            "Collaborated on software delivery in a freelance software-house environment.",
    },
    {
        company: "Back-End Tutor BNCC (Praetorian)",
        entries: [
            { image: prae, label: "Back-End Laravel" },
            { image: prae2, label: "Nov 2022 - Mar 2023" },
        ],
        description:
            "Tutored back-end development with Laravel for the BNCC Praetorian program.",
    },
    {
        company: "TV Komunitas RegPac (TVKOM)",
        entries: [
            { image: tvkomExp2, label: "Secretary & Videographer" },
            { image: tvkomExp, label: "Oct 2018 - Jan 2021" },
        ],
        description:
            "Supported club operations as secretary and documented activities through videography.",
    },
];

const ExperienceCard = ({ experience, entry }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isInteracted, setIsInteracted] = useState(false);

    const toggleDetails = () => {
        setIsInteracted(true);
        setIsExpanded((expanded) => !expanded);
    };
    const handleKeyDown = (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleDetails();
        }
    };

    return (
        <article
            className={`experience-image${isExpanded ? " is-expanded" : ""}${isInteracted ? " is-interacted" : ""}`}
            tabIndex={0}
            role="button"
            aria-expanded={isExpanded}
            aria-label={`${experience.company}: ${entry.label}. Activate to ${isExpanded ? "hide" : "show"} details.`}
            onClick={toggleDetails}
            onKeyDown={handleKeyDown}
            onBlur={() => setIsInteracted(false)}
            onMouseLeave={() => setIsInteracted(false)}
        >
            <img src={entry.image} alt="" />
            <div className="experience-caption">
                <h3>{experience.company}</h3>
                <h4>{entry.label}</h4>
                <span className="experience-hint">Hover or tap for details</span>
                <p>{experience.description}</p>
            </div>
        </article>
    );
};

const Experience = () => (
    <Fade bottom>
        <section className="experience" id="experience">
            <div className="experience-container">
                <div className="experience-title">
                    <h1><FaNetworkWired aria-hidden="true" /> Experiences</h1>
                    <h2>Work and Organization</h2>
                </div>
                <Swiper
                    effect="coverflow"
                    loop={true}
                    centeredSlides={true}
                    slidesPerView="auto"
                    coverflowEffect={{
                        rotate: 25,
                        stretch: 25,
                        depth: 200,
                        modifier: 2.5,
                    }}
                    pagination={{ el: ".swiper-pagination", clickable: true }}
                    navigation={{
                        nextEl: ".swiper-button-next",
                        prevEl: ".swiper-button-prev",
                        clickable: true,
                    }}
                    modules={[EffectCoverflow, Pagination, Navigation]}
                    className="swiper-container"
                >
                    {experienceData.map((experience) => (
                        <SwiperSlide key={`${experience.company}-${experience.entries[0].label}`}>
                            {experience.entries.map((entry) => (
                                <ExperienceCard
                                    experience={experience}
                                    entry={entry}
                                    key={entry.label}
                                />
                            ))}
                        </SwiperSlide>
                    ))}

                    <div className="slider-controler">
                        <div className="swiper-button-prev slider-arrow">
                            <FaArrowLeft className="arrow" aria-hidden="true" />
                        </div>
                        <div className="swiper-pagination"></div>
                        <div className="swiper-button-next slider-arrow">
                            <FaArrowRight className="arrow" aria-hidden="true" />
                        </div>
                    </div>
                </Swiper>
            </div>
        </section>
    </Fade>
);

export default Experience;
