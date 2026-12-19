import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim"; 
const ParticlesBackground = () => {

    const particlesInit = useCallback(async (engine) => {
        await loadSlim(engine);
    }, []);
    
    return(
        <Particles 
            id="tsparticles"
            init={particlesInit}
            options={{
                background: {
                    color: {
                        value: "#07111F",
                    },
                },
                fpsLimit: 60,
                interactivity: {
                    events: {
                        onClick: {
                            enable: true,
                            mode: "push",
                        },
                        onHover: {
                            enable: true,
                            mode: "repulse",
                        },
                        resize: true,
                    },
                    modes: {
                        push: {
                            quantity: 4,
                        },
                        repulse: {
                            distance: 100,
                            duration: 0.4,
                        },
                    },
                },
                particles: {
                    color: {
                        value: "#63D5FF",
                    },
                    links: {
                        color: "#63D5FF",
                        distance: 150,
                        enable: true,
                        opacity: 0.16,
                        width: 1,
                    },
                    move: {
                        direction: "none",
                        enable: true,
                        outModes: {
                            default: "bounce",
                        },
                        random: false,
                        speed: 1,
                        straight: false,
                    },
                    number: {
                        density: {
                            enable: true,
                            area: 800,
                        },
                        value: 34,
                    },
                    opacity: {
                        value: 0.38,
                    },
                    shape: {
                        type: "circle",
                    },
                    size: {
                        value: { min: 1, max: 3 },
                    },
                },
                detectRetina: true,
            }}
        />
    );
}

export default ParticlesBackground;