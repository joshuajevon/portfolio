import React, { useState, useRef } from "react";
import "../../styles/section/_contact.scss";
import {Input} from 'technotic';
import Button from "../../components/Button/Button.jsx"
import contactIcon from '../../assets/icon/Contact/Contact.svg'
import Gmail from '../../assets/icon/Contact/Gmail.svg'
import Line from '../../assets/icon/Contact/Line.svg'
import Whatsapp from '../../assets/icon/Contact/Whatsapp.svg'
import Submit from '../../assets/icon/Contact/Submit.svg'
import {Zoom} from 'react-reveal'
import emailjs from '@emailjs/browser';
import { FaCheckCircle, FaExclamationCircle } from "react-icons/fa";

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [validationError, setValidationError] = useState("");
  const form = useRef();

  const sendEmail = async (e) => {
    e.preventDefault();

    const formElement = form.current;
    if (!formElement) {
      setValidationError("The contact form is unavailable. Please try again.");
      return;
    }

    const name = formElement.user_name.value.trim();
    const email = formElement.user_email.value.trim();
    const subject = formElement.user_subject.value.trim();
    const message = formElement.message.value.trim();
    
    if (!name || !email || !subject || !message) {
      setValidationError("Please fill in all the required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setValidationError("Please enter a valid email address.");
      return;
    }

    setIsSending(true);
    setValidationError("");

    try {
      await emailjs.sendForm(
        'service_jsy4adp',
        'template_w0rfqws',
        formElement,
        'oLwY0UJ4c8o3Dom4v'
      );
      setIsSubmitted(true);
    } catch (error) {
      console.error("EmailJS failed to send the contact message:", error);
      const errorDetails = error?.text || error?.message;
      setValidationError(
        errorDetails
          ? `Unable to send your message: ${errorDetails}`
          : "Unable to send your message. Please try again or email me directly."
      );
    } finally {
      setIsSending(false);
    }
  };

  return(
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="contact-title">
          <img src={contactIcon} alt="" />
          <h1>Get In Touch</h1>
        </div>
        <Zoom bottom>
          <div className="contact-card">
            <div className="contact-left">
              <p>Let's collaborate, share ideas, and make a positive impact together. I can't wait to hear from you and see where our journey leads.</p>
              <div className="social-media">
                <div className="list-social-media">
                  <img src={Whatsapp} alt="" />
                  <p>082138476269</p>
                </div>
                <div className="list-social-media">
                  <img src={Line} alt="" />
                  <p>joshuajevon</p>
                </div>
                <div className="list-social-media">
                  <img src={Gmail} alt="" />
                  <p>joshuajevon05@gmail.com</p>
                </div>
              </div>
            </div>
            <div className="contact-right">
              {isSubmitted ? (
                <div className="contact-status contact-status-success" role="status" aria-live="polite">
                  <FaCheckCircle className="contact-status-icon" aria-hidden="true" />
                  <div>
                    <h2>Message sent!</h2>
                    <p>Thanks for reaching out. I'll get back to you soon.</p>
                  </div>
                </div>
                  ) : (
                    <form ref={form} onSubmit={sendEmail} className="contact-form">
                      <h2>Feel Free to Contact Me</h2>

                      <div className="contact-input">
                        
                        <Input.TextField 
                        inputSize={'large'}
                        fontSize={'18px'}
                        textPlaceholder={'Name'}
                        required
                        name="user_name"/>

                        <Input.TextField 
                        inputSize={'large'}
                        fontSize={'18px'}
                        textPlaceholder={'Email'}
                        required
                        name="user_email"/>

                        <Input.TextField 
                        inputSize={'large'}
                        fontSize={'18px'}
                        textPlaceholder={'Subject'}
                        required
                        name="user_subject"/>

                        <Input.TextField 
                        inputSize={'large'}
                        fontSize={'18px'}
                        textPlaceholder={'Message'}
                        required
                        name="message"/>
                      </div>

                      {validationError && (
                        <div className="contact-status contact-status-error" role="alert" aria-live="assertive">
                          <FaExclamationCircle className="contact-status-icon" aria-hidden="true" />
                          <p>{validationError}</p>
                        </div>
                      )}

                      <Button
                        text={isSending ? 'Sending...' : 'Submit'}
                        image={Submit}
                        disabled={isSending}
                      />
                    </form>
                  )}
            </div>
          </div>
        </Zoom>
      </div>
    </section>
  );
};

export default Contact;