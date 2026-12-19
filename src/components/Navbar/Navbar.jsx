import React, { Component } from 'react';
import "../../styles/components/_navbar.scss";
import Logo from "../../assets/icon/logo.svg";
import { Link } from 'react-scroll';
import { FaBars, FaTimes } from 'react-icons/fa';

class Navbar extends Component{
    state = { clicked: false, prevScrollY: 0, isHidden: false, isSlidingIn: true };

    componentDidMount() {
      window.addEventListener('scroll', this.handleScroll);
    }

    componentWillUnmount() {
      window.removeEventListener('scroll', this.handleScroll);
    }

    handleScroll = () => {
      const { prevScrollY } = this.state;
      const currentScrollY = window.scrollY;

      if (currentScrollY > prevScrollY) {
        this.setState({ isHidden: true, isSlidingIn: false });
      } else {
        this.setState({ isHidden: false, isSlidingIn: true });
      }

      this.setState({ prevScrollY: currentScrollY });
    };  

    handleClick = () => {
      this.setState((state) => ({ clicked: !state.clicked }));
    }

    handleMenuItemClick = () => {
      this.setState({ clicked: false });
    };

    render(){
      const { clicked, isHidden, isSlidingIn } = this.state;

      return (
        <>
          <nav className={`site-navbar ${isHidden ? 'hidden' : ''} ${isSlidingIn ? 'sliding-in' : ''} ${clicked ? 'menu-open' : ''}`}>
            <Link
              className="navbar-brand"
              to="landing"
              spy={true}
              smooth={true}
              offset={-50}
              duration={500}
              onClick={this.handleMenuItemClick}
              aria-label="Go to home"
            >
              <img src={Logo} alt="" />
            </Link>
            <ul id="navbar" className={`nav-links${clicked ? ' active' : ''}`}>
              <li>
                <Link to="landing" spy={true} smooth={true} offset={-50} duration={500} onClick={this.handleMenuItemClick}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="about" spy={true} smooth={true} offset={0} duration={500} onClick={this.handleMenuItemClick}>
                  About
                </Link>
              </li>
              <li>
                <Link to="skills" spy={true} smooth={true} offset={-50} duration={500} onClick={this.handleMenuItemClick}>
                  Skills
                </Link>
              </li>
              <li>
                <Link to="projects" spy={true} smooth={true} offset={-50} duration={500} onClick={this.handleMenuItemClick}>
                  Projects
                </Link>
              </li>
              <li>
                <Link to="experience" spy={true} smooth={true} offset={30} duration={500} onClick={this.handleMenuItemClick}>
                  Experiences
                </Link>
              </li>
              <li>
                <Link to="contact" spy={true} smooth={true} offset={50} duration={500} onClick={this.handleMenuItemClick}>
                  Contact
                </Link>
              </li>
            </ul>
            <button
              className="menu-toggle"
              type="button"
              aria-label={clicked ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={clicked}
              aria-controls="navbar"
              onClick={this.handleClick}
            >
              {clicked ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
            </button>
          </nav>
          {clicked && (
            <button
              className="nav-backdrop"
              type="button"
              aria-label="Close navigation menu"
              onClick={this.handleMenuItemClick}
            />
          )}
        </>
      );
    };
  }

  export default Navbar;