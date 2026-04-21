import React, { useMemo } from 'react';

const AVATARS = [
    'https://api.dicebear.com/8.x/adventurer/svg?seed=Felix',
    'https://api.dicebear.com/8.x/adventurer/svg?seed=Aneka',
    'https://api.dicebear.com/8.x/adventurer/svg?seed=Sam',
    'https://api.dicebear.com/8.x/adventurer/svg?seed=Peanut',
    'https://api.dicebear.com/8.x/adventurer/svg?seed=Buster',
    'https://api.dicebear.com/8.x/adventurer/svg?seed=Oreo',
    'https://api.dicebear.com/8.x/adventurer/svg?seed=Mittens',
    'https://api.dicebear.com/8.x/adventurer/svg?seed=Angel',
    'https://api.dicebear.com/8.x/adventurer/svg?seed=Coco',
    'https://api.dicebear.com/8.x/adventurer/svg?seed=Simba',
];

const AvatarNode = ({ url, delay, index }) => {
    // Random position within the radar
    // We want them spread across the radar screen
    const { top, left } = useMemo(() => {
        // Radius between 20% and 45% (to keep within the circle)
        const radius = Math.random() * 25 + 20; 
        const angle = Math.random() * 360;
        
        return {
            top: `calc(50% + ${radius * Math.sin(angle * Math.PI / 180)}%)`,
            left: `calc(50% + ${radius * Math.cos(angle * Math.PI / 180)}%)`
        };
    }, []);

    return (
        <div
            className="absolute rounded-full overflow-hidden border-2 border-primary-500 bg-gray-900 shadow-[0_0_15px_rgba(59,130,246,0.6)] radar-fade"
            style={{
                top,
                left,
                width: '45px',
                height: '45px',
                // We use transform directly in the keyframes, so keep position adjustments in margin
                marginTop: '-22.5px',
                marginLeft: '-22.5px',
                animationDelay: `${delay}s`,
            }}
        >
            <img src={url} alt="loading avatar" className="w-full h-full object-cover p-1" />
        </div>
    );
};

const LoadingScreen = () => {
    return (
        <div className="flex bg-black h-screen w-screen items-center justify-center overflow-hidden fixed top-0 left-0 z-50">
            {/* Background text / branding */}
           
            <div className="relative w-[320px] h-[320px] sm:w-[450px] sm:h-[450px] md:w-[600px] md:h-[600px] rounded-full border border-gray-800 flex items-center justify-center">
                {/* Crosshairs */}
                <div className="absolute w-full h-[1px] bg-gray-800/50"></div>
                <div className="absolute h-full w-[1px] bg-gray-800/50"></div>

                {/* Inner concentric circles */}
                <div className="absolute w-[75%] h-[75%] rounded-full border border-gray-800/60 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]"></div>
                <div className="absolute w-[50%] h-[50%] rounded-full border border-gray-800/60 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]"></div>
                <div className="absolute w-[25%] h-[25%] rounded-full border border-gray-800/60 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]"></div>

                {/* Sweeping radar arm */}
                <div 
                    className="absolute w-full h-full rounded-full radar-spin" 
                    style={{
                        background: 'conic-gradient(from 0deg, transparent 270deg, rgba(59, 130, 246, 0.15) 340deg, rgba(59, 130, 246, 0.5) 360deg)'
                    }}
                ></div>

                {/* Center dot/logo */}
                <div className="absolute w-14 h-14 bg-gradient-to-tr from-brand to-primary-500 rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(59,130,246,0.8)] z-10 border-2 border-white/20">
                    <div className="w-4 h-4 bg-white rounded-full animate-pulse shadow-[0_0_10px_white]"></div>
                </div>

                {/* Blinking Avatars */}
                {AVATARS.map((url, index) => (
                    <AvatarNode 
                        key={index} 
                        url={url} 
                        index={index}
                        // Negative delay so the animation starts already in progress!
                        // This prevents the screen from being empty initially.
                        delay={-(Math.random() * 4)} 
                    />
                ))}
            </div>
        </div>
    );
};

export default LoadingScreen;
