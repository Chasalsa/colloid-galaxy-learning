// src/App.jsx

import React, { useState, useEffect } from 'react';

// --- IMPORT SEMUA KOMPONEN (SUDAH TERMASUK RESULT SCREEN) ---
import WelcomeScreen from './components/WelcomeScreen';
import HomeScreen from './components/HomeScreen'; 
import QuizScreen from './components/QuizScreen'; 
import MateriScreen from './components/MateriScreen'; 
import GameScreen from './components/GameScreen'; 
import ResultScreen from './components/ResultScreen'; // <-- Sudah di-import

import { defaultConfig } from './constants'; 
import './App.css'; 

function App() {
    // State untuk melacak halaman yang sedang aktif
    const [currentPage, setCurrentPage] = useState('welcome');
    
    // Konfigurasi aplikasi
    const config = defaultConfig;
    
    // Fungsi navigasi yang akan dilewatkan ke komponen anak
    const navigateTo = (page) => {
        console.log(`Navigasi ke halaman: ${page}`);
        setCurrentPage(page);
    };
    
    // Menggantikan inisialisasi SDK (Tidak krusial untuk routing)
    useEffect(() => {
        console.log("SDK Initialization logic goes here...");
    }, []);
    
    // Logika rendering (Routing sederhana)
    const renderContent = () => {
        switch (currentPage) {
            case 'welcome':
                return <WelcomeScreen navigateTo={navigateTo} config={config} />;
            case 'home':
                return <HomeScreen navigateTo={navigateTo} config={config} />; 
            case 'quiz':
                return <QuizScreen navigateTo={navigateTo} config={config} />; 
            case 'materi':
                return <MateriScreen navigateTo={navigateTo} config={config} />;
            case 'game':
                return <GameScreen navigateTo={navigateTo} config={config} />;
            
            // --- KASUS KRUSIAL UNTUK RAPOR BELAJAR ---
            case 'result': 
                return <ResultScreen navigateTo={navigateTo} config={config} />;
            // ------------------------------------------
            
            default:
                // Fallback ke Welcome Screen jika state tidak valid
                return <WelcomeScreen navigateTo={navigateTo} config={config} />;
        }
    };

    return (
        <div id="app" className="min-h-screen">
            {renderContent()}
        </div>
    );
}

export default App;