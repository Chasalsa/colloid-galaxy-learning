// src/constants.js

export const defaultConfig = {
    astronaut_1_name: "Chacha",
    astronaut_2_name: "ChiChi",
    dialog_1: "Halo aku Chacha",
    dialog_2: "Salam, aku ChiChi",
    dialog_3: "Siapkah kamu berpetualang?",
    dialog_4: "Tentu! Ayo kita jelajahi Galaksi Koloid!",
    dialog_5: "Petualangan dimulai!",
    dialog_6: "Siapkan dirimu!",
    start_button_text: "Mulai Petualangan",
    main_title: "Galaksi Koloid",
    tagline: "Dunia Ajaib Koloid",
    quiz_title: "Kuis Koloid",
    card_color: "#e0e7ff",
    text_color: "#1e293b",
    primary_button_color: "#8b5cf6",
    secondary_button_color: "#f472b6",
    font_size: 16
};


export const quizQuestions = [
    {
        question: "Ukuran partikel koloid berkisar antara...",
        options: ["1-10 nm", "1-100 nm", "100-1000 nm", "lebih dari 1000 nm"],
        correctIndex: 1,
        explanation: "Partikel koloid memiliki ukuran 1-100 nm (nanometer). Ini lebih besar dari larutan sejati (< 1 nm) tetapi lebih kecil dari suspensi (> 100 nm). Ukuran ini membuat koloid memiliki sifat unik seperti efek Tyndall."
    },
    {
        question: "Efek Tyndall terjadi pada...",
        options: ["Larutan sejati", "Koloid", "Suspensi", "Semua campuran"],
        correctIndex: 1,
        explanation: "Efek Tyndall adalah penghamburan cahaya yang hanya terjadi pada koloid. Partikel koloid cukup besar untuk menghamburkan cahaya, sehingga berkas cahaya terlihat jelas. Larutan sejati terlalu kecil untuk menghamburkan cahaya, sedangkan suspensi menghalangi cahaya sepenuhnya."
    },
    {
        question: "Susu adalah contoh dari...",
        options: ["Larutan sejati", "Koloid", "Suspensi", "Unsur murni"],
        correctIndex: 1,
        explanation: "Susu adalah sistem koloid dengan partikel lemak dan protein terdispersi dalam air. Susu terlihat keruh tapi tidak mengendap, dan menunjukkan efek Tyndall - ciri khas koloid."
    },
    {
        question: "Partikel dalam larutan sejati dapat melewati kertas saring karena...",
        options: ["Terlalu besar", "Sangat kecil", "Berwarna", "Berbau"],
        correctIndex: 1,
        explanation: "Partikel larutan sejati berukuran sangat kecil (< 1 nm), bahkan lebih kecil dari pori-pori kertas saring, sehingga dapat melewatinya dengan mudah. Koloid dan suspensi tidak dapat melewati atau tersaring oleh kertas saring biasa."
    },
    {
        question: "Kabut adalah contoh koloid jenis...",
        options: ["Sol", "Emulsi", "Buih", "Aerosol"],
        correctIndex: 3,
        explanation: "Kabut adalah aerosol cair, yaitu koloid dengan fase terdispersi cairan (tetesan air) dalam medium pendispersi gas (udara). Contoh aerosol lainnya adalah awan, hairspray, dan asap."
    },
    {
        question: "Medium pendispersi dalam jeli adalah...",
        options: ["Gas", "Cairan", "Padat", "Plasma"],
        correctIndex: 2,
        explanation: "Jeli adalah emulsi padat atau gel, dengan medium pendispersi berupa zat padat (biasanya gelatin atau agar-agar). Fase terdispersinya adalah cairan yang terperangkap dalam struktur padat tersebut."
    },
    {
        question: "Air gula adalah contoh dari...",
        options: ["Koloid", "Suspensi", "Larutan sejati", "Aerosol"],
        correctIndex: 2,
        explanation: "Air gula adalah larutan sejati karena molekul gula (sukrosa) terlarut sempurna dalam air dengan ukuran partikel sangat kecil (< 1 nm). Larutan ini jernih, stabil, dan tidak menunjukkan efek Tyndall."
    },
    {
        question: "Partikel suspensi dapat mengendap karena...",
        options: ["Terlalu kecil", "Ukurannya besar", "Berwarna", "Transparan"],
        correctIndex: 1,
        explanation: "Partikel suspensi berukuran besar (> 100 nm), sehingga gaya gravitasi lebih besar dari gaya tumbukan molekul medium. Ini menyebabkan partikel tidak stabil dan akan mengendap jika didiamkan."
    },
    {
        question: "Santan termasuk koloid jenis...",
        options: ["Sol", "Emulsi", "Gel", "Buih"],
        correctIndex: 1,
        explanation: "Santan adalah emulsi, yaitu koloid dengan fase terdispersi cairan (minyak kelapa) dalam medium pendispersi cairan (air). Contoh emulsi lainnya adalah susu dan mayones."
    },
    {
        question: "Busa sabun adalah contoh koloid dengan zat terdispersi berupa...",
        options: ["Padat", "Cairan", "Gas", "Plasma"],
        correctIndex: 2,
        explanation: "Busa sabun adalah buih (foam), yaitu koloid dengan fase terdispersi gas (udara) dalam medium pendispersi cairan (larutan sabun). Gelembung-gelembung gas terperangkap dalam lapisan tipis cairan."
    }
];

export const colloidTypes = [
    {
        name: "Sol Padat",
        dispersed: "Padat",
        medium: "Padat",
        example: "Kaca berwarna, permata ruby"
    },
    {
        name: "Sol",
        dispersed: "Padat",
        medium: "Cairan",
        example: "Cat, tinta, lumpur"
    },
    {
        name: "Aerosol Padat",
        dispersed: "Padat",
        medium: "Gas",
        example: "Asap, debu di udara"
    },
    {
        name: "Emulsi Padat",
        dispersed: "Cairan",
        medium: "Padat",
        example: "Jeli, keju, mentega"
    },
    {
        name: "Emulsi",
        dispersed: "Cairan",
        medium: "Cairan",
        example: "Susu, santan, mayones"
    },
    {
        name: "Aerosol Cair",
        dispersed: "Cairan",
        medium: "Gas",
        example: "Kabut, awan, hairspray"
    },
    {
        name: "Buih Padat",
        dispersed: "Gas",
        medium: "Padat",
        example: "Batu apung, marshmallow"
    },
    {
        name: "Buih",
        dispersed: "Gas",
        medium: "Cairan",
        example: "Busa sabun, krim kocok"
    }
];

export const gameItems = [
    { name: "Air Garam", icon: "💧", type: "larutan" },
    { name: "Susu", icon: "🥛", type: "koloid" },
    { name: "Air Keruh", icon: "🏖️", type: "suspensi" },
    { name: "Kabut", icon: "🌫️", type: "koloid" },
    { name: "Gula dalam Air", icon: "🍹", type: "larutan" },
    { name: "Lumpur", icon: "🟤", type: "suspensi" },
    { name: "Jeli", icon: "🍮", type: "koloid" },
    { name: "Kopi Tubruk", icon: "☕", type: "suspensi" }
];