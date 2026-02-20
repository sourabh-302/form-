import React, { useState } from "react";

function Button() {
    const colors = [
        "bg-blue-500",
        "bg-red-500",
        "bg-green-500",
        "bg-purple-500",
        "bg-pink-500",
        "bg-orange-500",
    ];

    const [colorIndex, setColorIndex] = useState(0);

    const handleClick = () => {
        const nextIndex = (colorIndex + 1) % colors.length;
        setColorIndex(nextIndex);
    };

    return (
        <div className="flex items-center justify-center  ">
            <button
                onClick={handleClick}
                className={`${colors[colorIndex]} text-white px-8 py-3 rounded-2xl text-lg font-semibold shadow-lg transform transition-all duration-300 hover:scale-105 active:scale-95`}
            >
                Click Me 
            </button>
        </div>
    );
}

export default Button;
