// src/components/MateriScreen.jsx

import React from 'react';
import { defaultConfig, colloidTypes } from '../constants';

const MateriScreen = ({ navigateTo, config = defaultConfig }) => {
    const { 
        card_color: cardColor, text_color: textColor,
        primary_button_color: primaryColor, font_size: baseSize
    } = config;

    return (
        <div className="magic-gradient min-h-screen relative p-8">
            <div className="stars"></div>
            <div className="max-w-7xl mx-auto relative z-10 pt-10">
                
                {/* Header */}
                <div className="text-center mb-10">
                    <h1 
                        className="glow-text bubble-font text-white" 
                        style={{ fontSize: `${baseSize * 3}px`, textShadow: `0 0 15px ${cardColor}` }}
                    >
                        Tabel Jenis Koloid
                    </h1>
                    <p className="text-white mt-2" style={{ fontSize: `${baseSize * 1.2}px` }}>
                        Berdasarkan Fase Terdispersi dan Medium Pendispersi
                    </p>
                </div>

                {/* Tombol Kembali */}
                <div className="mb-6">
                    <button
                        onClick={() => navigateTo('home')}
                        className="px-6 py-2 rounded-full font-bold text-white transition-colors hover:scale-105"
                        style={{ backgroundColor: primaryColor, fontSize: `${baseSize}px` }}
                    >
                        ← Kembali ke Home
                    </button>
                </div>

                {/* Tabel Jenis Koloid */}
                <div className="overflow-x-auto card-glow rounded-xl" style={{ backgroundColor: cardColor, borderColor: primaryColor }}>
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead style={{ backgroundColor: primaryColor }}>
                            <tr>
                                <th 
                                    className="px-6 py-3 text-left bubble-font font-bold text-white uppercase tracking-wider"
                                    style={{ fontSize: `${baseSize * 1.1}px` }}
                                >
                                    Nama Koloid
                                </th>
                                <th 
                                    className="px-6 py-3 text-left bubble-font font-bold text-white uppercase tracking-wider"
                                    style={{ fontSize: `${baseSize * 1.1}px` }}
                                >
                                    Fase Terdispersi
                                </th>
                                <th 
                                    className="px-6 py-3 text-left bubble-font font-bold text-white uppercase tracking-wider"
                                    style={{ fontSize: `${baseSize * 1.1}px` }}
                                >
                                    Medium Pendispersi
                                </th>
                                <th 
                                    className="px-6 py-3 text-left bubble-font font-bold text-white uppercase tracking-wider"
                                    style={{ fontSize: `${baseSize * 1.1}px` }}
                                >
                                    Contoh
                                </th>
                            </tr>
                        </thead>
                        <tbody style={{ color: textColor, fontSize: `${baseSize}px` }}>
                            {colloidTypes.map((type, index) => (
                                <tr 
                                    key={index} 
                                    className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                                >
                                    <td className="px-6 py-4 whitespace-nowrap font-medium" style={{ color: primaryColor }}>
                                        {type.name}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {type.dispersed}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {type.medium}
                                    </td>
                                    <td className="px-6 py-4">
                                        {type.example}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    
                </div>
                
                {/* Penjelasan Tambahan (Opsional) */}
                <div className="mt-8 p-6 rounded-xl neon-border" style={{ backgroundColor: cardColor, borderColor: primaryColor }}>
                    <h3 className="bubble-font font-bold" style={{ color: primaryColor, fontSize: `${baseSize * 1.5}px` }}>
                        Apa beda Terdispersi & Pendispersi?
                    </h3>
                    <p className="mt-2" style={{ color: textColor, fontSize: `${baseSize}px` }}>
                        Zat **Terdispersi** adalah zat yang tersebar di dalam medium. Zat **Pendispersi** adalah medium tempat zat terdispersi tersebar.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default MateriScreen;