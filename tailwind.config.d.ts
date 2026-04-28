declare const _default: {
    content: string[];
    theme: {
        extend: {
            colors: {
                ink: string;
                panel: string;
                line: string;
                fog: string;
                neon: {
                    pink: string;
                    blue: string;
                    purple: string;
                    red: string;
                    yellow: string;
                };
            };
            fontFamily: {
                display: [string, string, string, string];
                body: [string, string, string, string];
            };
            boxShadow: {
                glass: string;
                neon: string;
                hot: string;
                danger: string;
            };
            backgroundImage: {
                stage: string;
            };
            keyframes: {
                floaty: {
                    "0%, 100%": {
                        transform: string;
                    };
                    "50%": {
                        transform: string;
                    };
                };
                glitch: {
                    "0%, 100%": {
                        transform: string;
                    };
                    "20%": {
                        transform: string;
                    };
                    "40%": {
                        transform: string;
                    };
                    "60%": {
                        transform: string;
                    };
                    "80%": {
                        transform: string;
                    };
                };
                scan: {
                    "0%": {
                        transform: string;
                    };
                    "100%": {
                        transform: string;
                    };
                };
                pulseGlow: {
                    "0%, 100%": {
                        boxShadow: string;
                    };
                    "50%": {
                        boxShadow: string;
                    };
                };
                shakeRatio: {
                    "0%, 100%": {
                        transform: string;
                    };
                    "20%": {
                        transform: string;
                    };
                    "40%": {
                        transform: string;
                    };
                    "60%": {
                        transform: string;
                    };
                    "80%": {
                        transform: string;
                    };
                };
            };
            animation: {
                floaty: string;
                glitch: string;
                scan: string;
                glow: string;
                ratio: string;
            };
        };
    };
    plugins: any[];
};
export default _default;
