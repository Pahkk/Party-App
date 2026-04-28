export default {
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                ink: "#13090a",
                panel: "rgba(30, 13, 14, 0.8)",
                line: "rgba(255, 245, 230, 0.12)",
                fog: "#d4b8a4",
                neon: {
                    pink: "#c84e58",
                    blue: "#f7d48b",
                    purple: "#7a1f27",
                    red: "#ff6b5e",
                    yellow: "#ffcc6b"
                }
            },
            fontFamily: {
                display: ["Avenir Next Condensed", "Arial Narrow", "Trebuchet MS", "sans-serif"],
                body: ["Avenir Next", "Trebuchet MS", "Verdana", "sans-serif"]
            },
            boxShadow: {
                glass: "0 22px 70px rgba(0, 0, 0, 0.45)",
                neon: "0 0 0 1px rgba(255,244,228,0.08), 0 0 30px rgba(247, 212, 139, 0.15)",
                hot: "0 0 28px rgba(200, 78, 88, 0.22)",
                danger: "0 0 28px rgba(255, 107, 94, 0.3)"
            },
            backgroundImage: {
                stage: "radial-gradient(circle at 50% 18%, rgba(255,226,161,0.28), transparent 18%), linear-gradient(90deg, #540b12 0%, #7a1219 18%, #190b0d 34%, #160a0c 66%, #7a1219 82%, #540b12 100%)"
            },
            keyframes: {
                floaty: {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-8px)" }
                },
                glitch: {
                    "0%, 100%": { transform: "translate(0, 0)" },
                    "20%": { transform: "translate(-2px, 1px)" },
                    "40%": { transform: "translate(2px, -1px)" },
                    "60%": { transform: "translate(-1px, 0)" },
                    "80%": { transform: "translate(1px, 1px)" }
                },
                scan: {
                    "0%": { transform: "translateY(-120%)" },
                    "100%": { transform: "translateY(120vh)" }
                },
                pulseGlow: {
                    "0%, 100%": { boxShadow: "0 0 0 1px rgba(255,244,228,0.08), 0 0 24px rgba(247, 212, 139, 0.14)" },
                    "50%": { boxShadow: "0 0 0 1px rgba(255,244,228,0.12), 0 0 36px rgba(200, 78, 88, 0.24)" }
                },
                shakeRatio: {
                    "0%, 100%": { transform: "translateX(0)" },
                    "20%": { transform: "translateX(-4px)" },
                    "40%": { transform: "translateX(4px)" },
                    "60%": { transform: "translateX(-3px)" },
                    "80%": { transform: "translateX(3px)" }
                }
            },
            animation: {
                floaty: "floaty 5s ease-in-out infinite",
                glitch: "glitch 320ms steps(2, end) 2",
                scan: "scan 8s linear infinite",
                glow: "pulseGlow 2.8s ease-in-out infinite",
                ratio: "shakeRatio 420ms ease-in-out 2"
            }
        }
    },
    plugins: []
};
