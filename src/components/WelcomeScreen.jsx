// src/components/WelcomeScreen.jsx

import React, { useState } from 'react';
import Astronaut from './Astronaut';
import { defaultConfig } from '../constants'; 

const dialogsData = [
    { text: defaultConfig.dialog_1, side: 'left', weight: 600, color: defaultConfig.secondary_button_color },
    { text: defaultConfig.dialog_2, side: 'right', weight: 600, color: defaultConfig.primary_button_color },
    { text: defaultConfig.dialog_3, side: 'left', weight: 400, color: defaultConfig.secondary_button_color },
    { text: defaultConfig.dialog_4, side: 'right', weight: 400, color: defaultConfig.primary_button_color },
    { text: defaultConfig.dialog_5, side: 'left', weight: 400, color: defaultConfig.secondary_button_color },
    { text: defaultConfig.dialog_6, side: 'right', weight: 600, color: defaultConfig.primary_button_color }
];

const WelcomeScreen = ({ navigateTo, config = defaultConfig }) => {
    // Menggantikan variabel global currentDialogIndex dengan State
    const [currentDialogIndex, setCurrentDialogIndex] = useState(0);
    const currentDialog = dialogsData[currentDialogIndex];

    const handleDialogNext = () => {
        if (currentDialogIndex < dialogsData.length - 1) {
            setCurrentDialogIndex(prevIndex => prevIndex + 1);
        } else {
            // Setelah dialog selesai, navigasi ke halaman 'home'
            navigateTo('home');
        }
    };

    // Ekstraksi konfigurasi
    const baseSize = config.font_size;
    const { 
        card_color: cardColor, text_color: textColor,
        primary_button_color: primaryColor, secondary_button_color: secondaryColor,
        astronaut_1_name: astronaut1Name, astronaut_2_name: astronaut2Name,
        start_button_text: startButtonText, main_title: mainTitle
    } = config;

    const isLastDialog = currentDialogIndex === dialogsData.length - 1;
    const buttonText = isLastDialog ? `🚀 ${startButtonText}` : 'Lanjut →';
    const buttonColor = isLastDialog ? primaryColor : secondaryColor;
    const fontSize = currentDialog.weight === 600 ? baseSize * 1.125 : baseSize;

    return (
        // Menggunakan kelas dari HTML aslimu (yang sekarang dimuat via CDN/App.css)
        <div className="galaxy-bg min-h-screen">
            <div className="stars"></div> 
            {/* Galaxy Orbs di sini (dikonversi ke JSX) */}
            <div className="galaxy-orb" style={{ width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(147, 51, 234, 0.4), transparent)', top: '20%', left: '10%' }}></div>
            {/* Lanjutkan semua orb dari HTML aslimu */}

            <div className="w-full min-h-full p-6 md:p-12 relative" style={{ zIndex: 1, fontFamily: 'Bubblegum Sans, cursive' }}>
                <div className="max-w-7xl mx-auto">
                    
                    {/* Title */}
                    <div className="text-center mb-12">
                        <h1 
                            className="glow-text bubble-font" 
                            style={{ 
                                fontSize: `${baseSize * 3.5}px`, 
                                fontWeight: 'bold', 
                                color: cardColor, 
                                textShadow: '0 0 30px rgba(255, 255, 255, 0.6), 0 0 60px rgba(168, 85, 247, 0.4)' 
                            }}
                        >
                            {mainTitle}
                        </h1>
                    </div>

                    {/* Astronauts Grid */}
                    <div className="grid grid-cols-2 gap-8 max-w-3xl mx-auto items-end mb-12">
                        <Astronaut 
                            name={astronaut1Name} 
                            baseSize={baseSize} 
                            filterColor="rgba(147, 51, 234, 0.5)" 
                            animationDelay={0}
                            isLeft={true}
                        />
                        <Astronaut 
                            name={astronaut2Name} 
                            baseSize={baseSize} 
                            filterColor="rgba(236, 72, 153, 0.5)" 
                            animationDelay={1}
                            isLeft={false}
                        />
                    </div>

                    {/* Dialog Area */}
                    <div className="max-w-2xl mx-auto" style={{ position: 'relative', zIndex: 10 }}>
                        {/* Dialog Bubble */}
                        <div className={`dialog-bubble dialog-${currentDialog.side}`} style={{ borderColor: currentDialog.color }}>
                            <p style={{ fontSize: `${fontSize}px`, fontWeight: currentDialog.weight, color: textColor, margin: 0 }}>
                                {currentDialog.text}
                            </p>
                        </div>

                        {/* Button */}
                        <div className="text-center pt-6 relative" style={{ zIndex: 1000 }}>
                            <button
                                onClick={handleDialogNext}
                                className="transition-all hover:scale-105 active:scale-95"
                                style={{ 
                                    backgroundColor: buttonColor, color: 'white',
                                    fontSize: `${isLastDialog ? baseSize * 1.25 : baseSize}px`, cursor: 'pointer', 
                                    padding: isLastDialog ? '20px 40px' : '12px 32px', borderRadius: '9999px',
                                    fontWeight: 'bold', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                                }}
                            >
                                {buttonText}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WelcomeScreen;