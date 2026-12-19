import React, { useState, useRef } from "react";
import "../../styles/section/_contact.scss";
import Button from "../../components/Button/Button.jsx"
import contactIcon from "../../assets/icon/Contact/Contact.svg"
import Gmail from "../../assets/icon/Contact/Gmail.svg"
import Whatsapp from "../../assets/icon/Contact/Whatsapp.svg"
import Submit from "../../assets/icon/Contact/Submit.svg"
import { Zoom } from "react-reveal"
import emailjs from '@emailjs/browser';
import { FaCheckCircle, FaExclamationCircle } from "react-icons/fa";

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const form = useRef();

  const sendEmail = async (e) => {
    e.preventDefault();

    const formElement = form.current;
    if (!formElement) {
      setSubmitError("The form is unavailable. Please try again.");
      return;
    }

    if (!formElement.reportValidity()) {
      return;
    }

    setIsSending(true);
    setSubmitError("");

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
      setSubmitError(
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
            <aside className="contact-intro" aria-label="Contact details">
              <span className="contact-kicker">LET'S CONNECT</span>
              <h2>Have a project in mind?</h2>
              <p>Let's share ideas and create something meaningful together. Send me a message and I'll get back to you soon.</p>
              <div className="contact-details">
                <a className="contact-detail" href="https://wa.me/6282138476269" target="_blank" rel="noreferrer">
                  <img src={Whatsapp} alt="" />
                  <span>
                    <small>WhatsApp</small>
                    <strong>+62 821-3847-6269</strong>
                  </span>
                </a>
                <a className="contact-detail" href="mailto:joshuajevon05@gmail.com">
                  <img src={Gmail} alt="" />
                  <span>
                    <small>Email</small>
                    <strong>joshuajevon05@gmail.com</strong>
                  </span>
                </a>
              </div>
            </aside>
            <div className="contact-form-panel">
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
                  <div className="contact-form-heading">
                    <span className="contact-kicker">YOUR MESSAGE</span>
                    <h2>Tell me what you're working on</h2>
                    <p>I'll reply as soon as I can.</p>
                  </div>

                  <div className="contact-fields">
                    <label className="contact-field">
                      <span>Name</span>
                      <input
                        type="text"
                        name="user_name"
                        autoComplete="name"
                        placeholder="Your name"
                        required
                      />
                    </label>
                    <label className="contact-field">
                      <span>Email</span>
                      <input
                        type="email"
                        name="user_email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        required
                      />
                    </label>
                    <label className="contact-field">
                      <span>Subject</span>
                      <input
                        type="text"
                        name="user_subject"
                        placeholder="What would you like to discuss?"
                        required
                      />
                    </label>
                    <label className="contact-field">
                      <span>Message</span>
                      <textarea
                        name="message"
                        rows="4"
                        placeholder="A few details about your project..."
                        required
                      />
                    </label>
                  </div>

                  {submitError && (
                    <div className="contact-status contact-status-error" role="alert" aria-live="assertive">
                      <FaExclamationCircle className="contact-status-icon" aria-hidden="true" />
                      <p>{submitError}</p>
                    </div>
                  )}

                  <Button
                    text={isSending ? "Sending..." : "Send message"}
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