// src/components/HomeScreen.jsx

import React from 'react'; 
import { defaultConfig } from '../constants'; 

const floatingItemsData = [
    { name: "Larutan", top: '15%', left: '5%', size: '100px', color: '#ffb300' },
    { name: "Suspensi", top: '65%', left: '80%', size: '120px', color: '#00bcd4' },
    { name: "Koloid", top: '40%', left: '45%', size: '80px', color: '#8b5cf6' },
];

// --- UPDATE: Tambahkan Item Rapor Belajar ---
const menuItems = [
    { title: 'Uji Pengetahuan (Kuis)', description: 'Uji kemampuanmu tentang materi koloid.', action: 'quiz', icon: '❓', buttonText: 'Mulai Kuis' },
    { title: 'Pelajari Materi', description: 'Lihat penjelasan mendalam tentang jenis-jenis koloid.', action: 'materi', icon: '📚', buttonText: 'Lihat Materi' },
    { title: 'Pilih Koloid (Game)', description: 'Tentukan jenis koloid dari benda-benda sekitar.', action: 'game', icon: '🎮', buttonText: 'Main Game' },
    // Item baru untuk Rapor
    { title: 'Rapor Belajar', description: 'Lihat grafik performa dan unduh nilai skormu.', action: 'result', icon: '📊', buttonText: 'Lihat Rapor' },
];
// ---------------------------------------------

const HomeScreen = ({ navigateTo, config = defaultConfig }) => {
    const { 
        card_color: cardColor, text_color: textColor,
        primary_button_color: primaryColor,
        font_size: baseSize, main_title: mainTitle, tagline
    } = config;

    return (
        <div className="magic-gradient min-h-screen relative p-4 md:p-8">
            <div className="stars"></div>
            
            {/* Floating Items */}
            {floatingItemsData.map((item, index) => (
                <div 
                    key={index}
                    className="float-animation absolute text-white neon-border flex items-center justify-center p-2 rounded-full bubble-font"
                    style={{
                        top: item.top,
                        left: item.left,
                        width: item.size,
                        height: item.size,
                        borderColor: item.color,
                        zIndex: 1,
                        background: 'rgba(255, 255, 255, 0.1)',
                        fontSize: `${baseSize * 0.9}px`
                    }}
                >
                    {item.name}
                </div>
            ))}

            <div className="max-w-6xl mx-auto relative z-10 pt-10 md:pt-16">
                
                {/* Header Title */}
                <div className="text-center mb-10 md:mb-16">
                    <h1 
                        className="glow-text bubble-font text-white leading-snug" 
                        style={{ fontSize: `clamp(2rem, 5vw, ${baseSize * 3.5}px)`, textShadow: `0 0 15px ${cardColor}` }}
                    >
                        {mainTitle}
                    </h1>
                    <p className="text-white mt-2 text-base md:text-xl opacity-90">
                        {tagline}
                    </p>
                </div>

                {/* Menu Grid (Diupdate menjadi 4 kolom) */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 pb-10">
                    {menuItems.map((item, index) => (
                        <div
                            key={index}
                            className="card-glow neon-border p-4 md:p-6 rounded-xl text-center cursor-pointer transition-all hover:scale-[1.03] active:scale-[0.98] flex flex-col justify-between"
                            style={{ backgroundColor: cardColor, borderColor: primaryColor }}
                            onClick={() => navigateTo(item.action)}
                        >
                            <div>
                                <span className="text-4xl md:text-5xl mb-3 block">{item.icon}</span>
                                <h2 className="bubble-font font-bold mb-2 text-lg md:text-xl" style={{ color: primaryColor }}>
                                    {item.title}
                                </h2>
                                <p className="text-sm" style={{ color: textColor }}>
                                    {item.description}
                                </p>
                            </div>
                            
                            <button
                                className="mt-4 px-4 md:px-6 py-2 rounded-full font-bold text-white transition-colors text-sm"
                                style={{ backgroundColor: primaryColor }}
                            >
                                {item.buttonText}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HomeScreen;