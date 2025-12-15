// src/components/ResultScreen.jsx

import React, { useEffect, useState } from 'react';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend 
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import * as XLSX from 'xlsx';
import { defaultConfig } from '../constants';

// --- FUNGSI PURE: Logika Penilaian (Ditempatkan di luar komponen untuk stabilitas ESLint) ---
const getPredikat = (score) => {
    if (score >= 90) return "Memahami Materi";
    if (score >= 70) return "Cukup Memahami";
    return "Kurang Memahami Materi";
};
// -----------------------------------------------------------------------------------------

// Registrasi komponen Chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ResultScreen = ({ navigateTo, config = defaultConfig }) => {
    
    const [results, setResults] = useState({
        quiz: { score: 0, status: 'Belum Dimainkan' },
        game: { score: 0, status: 'Belum Dimainkan' }
    });

    const { 
        card_color: cardColor, 
        text_color: textColor,
        primary_button_color: primaryColor, 
        font_size: baseSize
    } = config;

    // Ambil data dari LocalStorage saat loading
    useEffect(() => {
        const quizData = JSON.parse(localStorage.getItem('quizResult'));
        const gameData = JSON.parse(localStorage.getItem('gameResult'));

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setResults({
            quiz: quizData ? { 
                score: quizData.score, 
                status: getPredikat(quizData.score),
                details: `Benar ${quizData.correct}/${quizData.total}`
            } : { score: 0, status: 'Belum Dimainkan', details: '-' },
            game: gameData ? { 
                score: gameData.score, 
                status: getPredikat(gameData.score),
                details: `Benar ${gameData.correct}/${gameData.total}`
            } : { score: 0, status: 'Belum Dimainkan', details: '-' }
        });
    // --- SOLUSI BLOCK COMMENT UNTUK MENGHILANGKAN GARIS KUNING ---
     
    }, []); 
    // ----------------------------------------------------------

    // Konfigurasi Chart
    const chartData = {
        labels: ['Kuis Pengetahuan', 'Game Koloid'],
        datasets: [
            {
                label: 'Nilai Skor (0-100)',
                data: [results.quiz.score, results.game.score],
                backgroundColor: [
                    results.quiz.score >= 70 ? '#10b981' : '#f43f5e', 
                    results.game.score >= 70 ? '#8b5cf6' : '#f43f5e',
                ],
                borderColor: [
                    results.quiz.score >= 70 ? '#059669' : '#e11d48',
                    results.game.score >= 70 ? '#7c3aed' : '#e11d48',
                ],
                borderWidth: 2,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { 
                position: 'top', 
                labels: { 
                    color: 'white' 
                } 
            },
            title: { 
                display: true, 
                text: 'Grafik Kemampuan Siswa', 
                color: 'white',
                font: { size: baseSize * 1.5 }
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100,
                ticks: { color: 'white' },
                grid: { color: 'rgba(255, 255, 255, 0.1)' }
            },
            x: {
                ticks: { color: 'white' }
            }
        }
    };

    // Fungsi Download Excel
    const handleDownloadExcel = () => {
        const dataToExport = [
            { 
                "Kategori": "Kuis Pengetahuan", 
                "Skor (0-100)": results.quiz.score, 
                "Detail": results.quiz.details,
                "Predikat": results.quiz.status 
            },
            { 
                "Kategori": "Game Drag & Drop", 
                "Skor (0-100)": results.game.score, 
                "Detail": results.game.details,
                "Predikat": results.game.status 
            },
            {
                "Kategori": "Rata-Rata Akhir",
                "Skor (0-100)": Math.round((results.quiz.score + results.game.score) / 2),
                "Detail": "-",
                "Predikat": getPredikat(Math.round((results.quiz.score + results.game.score) / 2))
            }
        ];

        const ws = XLSX.utils.json_to_sheet(dataToExport);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Hasil Belajar");
        XLSX.writeFile(wb, "Rapor_Galaksi_Koloid.xlsx");
    };

    return (
        <div className="magic-gradient min-h-screen relative p-4 md:p-8 flex flex-col items-center">
            <div className="stars"></div>
            <div className="max-w-4xl w-full relative z-10 pt-5">
                
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="glow-text bubble-font text-white" style={{ fontSize: `${baseSize * 2.5}px` }}>
                        Rapor Hasil Belajar
                    </h1>
                    <p className="text-white mt-2">Analisis kemampuanmu di Galaksi Koloid</p>
                </div>

                {/* Container Chart & Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    
                    {/* Bagian Chart */}
                    <div className="card-glow neon-border p-4 rounded-xl" style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}>
                        <Bar data={chartData} options={chartOptions} />
                    </div>

                    {/* Bagian Tabel Detail */}
                    <div className="card-glow neon-border p-6 rounded-xl flex flex-col justify-center" style={{ backgroundColor: cardColor }}>
                        <h3 className="bubble-font font-bold mb-4 text-center" style={{ fontSize: '1.5rem', color: primaryColor }}>Detail Nilai</h3>
                        
                        <div className="space-y-4">
                            <div className="p-3 rounded-lg border bg-white/50">
                                <p className="font-bold text-base" style={{ color: textColor }}>🧩 Kuis Pengetahuan</p>
                                <p className="text-sm italic" style={{ color: textColor }}>({results.quiz.details})</p>
                                <div className="flex justify-between items-center mt-1">
                                    <span className="text-2xl font-bold" style={{ color: results.quiz.score >= 70 ? '#10b981' : '#f43f5e' }}>
                                        {results.quiz.score}
                                    </span>
                                    <span className="text-xs px-2 py-1 rounded border" style={{ backgroundColor: primaryColor, color: 'white' }}>
                                        {results.quiz.status}
                                    </span>
                                </div>
                            </div>

                            <div className="p-3 rounded-lg border bg-white/50">
                                <p className="font-bold text-base" style={{ color: textColor }}>🎮 Game Koloid</p>
                                <p className="text-sm italic" style={{ color: textColor }}>({results.game.details})</p>
                                <div className="flex justify-between items-center mt-1">
                                    <span className="text-2xl font-bold" style={{ color: results.game.score >= 70 ? '#8b5cf6' : '#f43f5e' }}>
                                        {results.game.score}
                                    </span>
                                    <span className="text-xs px-2 py-1 rounded border" style={{ backgroundColor: primaryColor, color: 'white' }}>
                                        {results.game.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tombol Aksi */}
                <div className="flex flex-col md:flex-row gap-4 justify-center">
                    <button
                        onClick={handleDownloadExcel}
                        className="px-8 py-3 rounded-full font-bold text-white transition-all hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                        style={{ backgroundColor: '#10b981' }}
                    >
                        📥 Unduh Rapor (Excel)
                    </button>
                    
                    <button
                        onClick={() => navigateTo('home')}
                        className="px-8 py-3 rounded-full font-bold text-white transition-all hover:scale-105 shadow-lg"
                        style={{ backgroundColor: primaryColor }}
                    >
                        🏠 Kembali ke Home
                    </button>
                </div>

            </div>
        </div>
    );
};

export default ResultScreen;