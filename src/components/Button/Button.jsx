import React from "react";
import '../../styles/components/_button.scss'

const Button = ({text, link, image, disabled = false}) => {
    const content = (
        <>
            {text}
            {image && <img src={image} alt="" className="icon" />}
        </>
    );

    if (link) {
        return (
            <a
                className="button-action"
                href={link}
                target="_blank"
                rel="noreferrer"
            >
                {content}
            </a>
        );
    }

    return (
        <button className="button-action" type="submit" disabled={disabled}>
            {content}
        </button>
    );
}

export default Button;