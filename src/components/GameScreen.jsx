// src/components/GameScreen.jsx

import React, { useState } from 'react';
import { defaultConfig, gameItems } from '../constants';

const dropZones = [
    { id: 'larutan', title: 'Larutan Sejati', color: '#10b981' }, 
    { id: 'koloid', title: 'Koloid', color: '#8b5cf6' }, 
    { id: 'suspensi', title: 'Suspensi', color: '#f59e0b' }, 
];

const GameScreen = ({ navigateTo, config = defaultConfig }) => {
    // State items
    const [items, setItems] = useState(
        gameItems.map(item => ({ ...item, zone: null, isCorrect: null }))
    );
    
    // State untuk Drag & Drop dan Seleksi (Klik/Tap)
    const [draggedItemId, setDraggedItemId] = useState(null); // Untuk Drag
    const [selectedItemId, setSelectedItemId] = useState(null); // Untuk Klik (Mobile friendly)
    const [gameResult, setGameResult] = useState(null); 

    const { 
        card_color: cardColor, text_color: textColor,
        primary_button_color: primaryColor, font_size: baseSize
    } = config;

    const correctCount = items.filter(item => item.isCorrect === true).length;
    const allItemsPlaced = items.every(item => item.zone !== null);

    // --- LOGIKA UTAMA (Universal Move) ---
    const moveItemToZone = (itemId, zoneId) => {
        const droppedItem = gameItems.find(i => i.name === itemId);
        if (!droppedItem) return;

        // Cek apakah jenis item sesuai dengan zona
        const isCorrectDrop = droppedItem.type === zoneId;
        
        setItems(prevItems => prevItems.map(item => {
            if (item.name === itemId) {
                return { ...item, zone: zoneId, isCorrect: isCorrectDrop };
            }
            return item;
        }));

        // Reset state
        setDraggedItemId(null);
        setSelectedItemId(null);
    };

    // --- EVENT HANDLERS KLIK/TAP (Untuk Mobile) ---

    const handleItemClick = (id) => {
        // Jika item ini sudah diseleksi, batalkan seleksi. Jika belum, seleksi.
        if (selectedItemId === id) {
            setSelectedItemId(null);
        } else {
            setSelectedItemId(id);
        }
    };

    const handleZoneClick = (zoneId) => {
        if (selectedItemId) {
            moveItemToZone(selectedItemId, zoneId);
        }
    };

    // --- EVENT HANDLERS DRAG & DROP (Untuk Desktop) ---

    const handleDragStart = (e, id) => {
        setDraggedItemId(id);
        setSelectedItemId(id); // Auto select juga biar visualnya sama
        e.dataTransfer.setData("itemId", id);
        e.dataTransfer.effectAllowed = "move";
    };

    const handleDragOver = (e) => {
        e.preventDefault(); 
        e.dataTransfer.dropEffect = "move";
    };

    const handleDrop = (e, dropZoneId) => {
        e.preventDefault();
        const itemId = e.dataTransfer.getData("itemId");
        if(itemId) moveItemToZone(itemId, dropZoneId);
    };

    // --- LOGIKA CEK HASIL + PENYIMPANAN SKOR (Local Storage) ---

    const handleCheckResults = () => {
        if (!allItemsPlaced) return;
        
        const finalCorrectCount = items.filter(item => item.isCorrect === true).length;
        
        // Hitung skor 0-100
        const finalScore = Math.round((finalCorrectCount / items.length) * 100);
        
        // Simpan ke LocalStorage
        localStorage.setItem('gameResult', JSON.stringify({
            score: finalScore,
            correct: finalCorrectCount,
            total: items.length,
            date: new Date().toLocaleDateString()
        }));
        
        setGameResult({
            score: finalCorrectCount,
            total: items.length
        });
    };

    // --- KOMPONEN KECIL ---

    const DraggableItem = ({ item }) => {
        const isSelected = selectedItemId === item.name;
        const isDragging = draggedItemId === item.name;
        
        // Visual Logic
        let itemBg = cardColor;
        let itemBorder = primaryColor;
        
        if (item.zone !== null) {
            // Jika sudah ditaruh
            itemBg = item.isCorrect ? '#dcfce7' : '#fee2e2';
            itemBorder = item.isCorrect ? '#10b981' : '#ef4444';
        } else if (isSelected) {
            // Jika sedang dipilih/klik
            itemBg = '#f3e8ff'; // Ungu muda banget
            itemBorder = '#7c3aed'; // Ungu tua
        }

        return (
            <div
                id={item.name}
                draggable={item.zone === null} 
                onDragStart={(e) => handleDragStart(e, item.name)}
                // Hanya aktifkan klik jika belum ditaruh (untuk mode tap/select)
                onClick={() => item.zone === null && handleItemClick(item.name)} 
                className={`
                    draggable p-2 md:p-3 rounded-lg border-2 text-center transition-all select-none
                    ${item.zone === null ? 'cursor-pointer hover:scale-105 shadow-md' : 'cursor-default'}
                    ${isSelected ? 'ring-2 ring-purple-500 ring-offset-2 scale-105' : ''}
                    ${isDragging ? 'opacity-50' : 'opacity-100'}
                `}
                style={{ 
                    backgroundColor: itemBg, 
                    borderColor: itemBorder,
                    color: textColor,
                    fontSize: `${baseSize}px`,
                }}
            >
                <span className="text-xl md:text-2xl block md:inline mb-1 md:mb-0">{item.icon}</span> 
                <span className="text-sm md:text-base font-medium">{item.name}</span>
                {item.zone && (
                    <span className="ml-2 text-xs font-bold">
                        {item.isCorrect ? '✅' : '❌'}
                    </span>
                )}
            </div>
        );
    };

    const DropZone = ({ zone }) => {
        const itemsInZone = items.filter(item => item.zone === zone.id);
        const isTarget = selectedItemId !== null; // Visual hint kalau user lagi pegang item
        
        return (
            <div
                onClick={() => handleZoneClick(zone.id)} // Support Tap-to-drop
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, zone.id)}
                className={`
                    drop-zone p-4 rounded-xl neon-border min-h-[150px] md:min-h-[250px] transition-all relative
                    ${isTarget ? 'hover:bg-white/10 cursor-pointer border-dashed' : ''}
                `}
                style={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.1)', 
                    borderColor: isTarget ? '#ffffff' : zone.color, // Border jadi putih jika siap menerima item
                    boxShadow: `0 0 10px ${zone.color}`
                }}
            >
                <h3 className="bubble-font font-bold mb-3 text-white text-center text-lg md:text-xl">
                    {zone.title}
                </h3>
                
                {/* Hint Text jika kosong dan user sedang menyeleksi */}
                {itemsInZone.length === 0 && isTarget && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-50 text-white text-sm">
                        Klik / Drop di sini
                    </div>
                )}

                <div className="flex flex-wrap gap-2 justify-center content-start">
                    {itemsInZone.map(item => (
                        <DraggableItem key={item.name} item={item} />
                    ))}
                </div>
            </div>
        );
    };

    // --- RENDER HASIL AKHIR ---
    
    if (gameResult) {
        return (
            <div className="magic-gradient min-h-screen flex items-center justify-center p-4">
                <div 
                    className="card-glow neon-border p-6 md:p-8 rounded-xl text-center max-w-lg w-full"
                    style={{ backgroundColor: cardColor, borderColor: primaryColor }}
                >
                    <h2 className="bubble-font font-bold mb-4" style={{ color: primaryColor, fontSize: `${baseSize * 2}px` }}>
                        Game Selesai!
                    </h2>
                    <p style={{ color: textColor, fontSize: `${baseSize * 1.5}px` }} className="mb-6">
                        Skor Kamu: {gameResult.score} dari {gameResult.total}
                    </p>
                    <button
                        onClick={() => navigateTo('home')}
                        className="px-8 py-3 rounded-full font-bold text-white transition-colors hover:scale-105"
                        style={{ backgroundColor: primaryColor, fontSize: `${baseSize * 1.2}px` }}
                    >
                        Kembali ke Home
                    </button>
                </div>
            </div>
        );
    }
    
    const unplacedItems = items.filter(item => item.zone === null);

    return (
        <div className="magic-gradient min-h-screen relative p-4 md:p-8">
            <div className="stars"></div>
            <div className="max-w-7xl mx-auto relative z-10 pt-5 md:pt-10">
                <div className="text-center mb-6 md:mb-10">
                    <h1 
                        className="glow-text bubble-font text-white leading-tight" 
                        style={{ fontSize: `clamp(2rem, 4vw, ${baseSize * 3}px)`, textShadow: `0 0 15px ${cardColor}` }}
                    >
                        Pilih Koloid
                    </h1>
                    <p className="text-white mt-2 text-sm md:text-base opacity-90">
                        {selectedItemId ? "Sekarang pilih kotak tujuannya!" : "Klik atau seret benda ke kategori yang tepat!"}
                    </p>
                </div>

                {/* Zona Item Tersedia */}
                <div 
                    className="neon-border p-4 rounded-xl mb-6 md:mb-8"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', borderColor: primaryColor }}
                >
                    <h3 className="text-white mb-3 font-bold text-sm md:text-base">
                        Item Tersedia ({unplacedItems.length}/{items.length})
                    </h3>
                    
                    {/* Grid responsif untuk item */}
                    <div className="flex flex-wrap gap-2 md:gap-3 justify-center md:justify-start">
                        {unplacedItems.map(item => (
                            <DraggableItem key={item.name} item={item} />
                        ))}
                    </div>
                    
                    {unplacedItems.length === 0 && (
                        <p className="text-center text-white italic opacity-70 mt-2">Semua item sudah ditempatkan. Cek hasilnya!</p>
                    )}
                </div>

                {/* Zona Drop (Grid Responsif) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
                    {dropZones.map(zone => (
                        <DropZone key={zone.id} zone={zone} />
                    ))}
                </div>

                {/* Tombol Cek Hasil */}
                <div className="text-center pb-8">
                    <button
                        onClick={handleCheckResults}
                        disabled={!allItemsPlaced || gameResult}
                        className={`px-8 py-3 rounded-full font-bold text-white transition-all transform duration-200 ${allItemsPlaced ? 'pulse-glow hover:scale-105' : 'opacity-50 cursor-not-allowed'}`}
                        style={{ 
                            backgroundColor: primaryColor, 
                            fontSize: `${baseSize * 1.2}px`
                        }}
                    >
                        Cek Hasil ({correctCount}/{items.length} Benar)
                    </button>
                </div>
            </div>
        </div>
    );
};

export default GameScreen;