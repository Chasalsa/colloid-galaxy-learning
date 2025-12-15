// src/components/QuizScreen.jsx

import React, { useState } from 'react'; 
import { defaultConfig, quizQuestions } from '../constants';

const QuizScreen = ({ navigateTo, config = defaultConfig }) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [showFeedback, setShowFeedback] = useState(false);

    const currentQuestionData = quizQuestions[currentQuestionIndex];

    const { 
        card_color: cardColor, text_color: textColor,
        primary_button_color: primaryColor, secondary_button_color: secondaryColor,
        font_size: baseSize, quiz_title: quizTitle
    } = config;

    // Handler ketika jawaban dipilih
    const handleAnswerSelect = (index) => {
        if (showFeedback) return;
        setSelectedAnswer(index);
        setShowFeedback(true);

        const isCorrect = index === currentQuestionData.correctIndex;
        if (isCorrect) {
            setScore(prevScore => prevScore + 1);
        }
    };

    const handleNextQuestion = () => {
        setSelectedAnswer(null);
        setShowFeedback(false);
        
        if (currentQuestionIndex < quizQuestions.length - 1) {
            setCurrentQuestionIndex(prevIndex => prevIndex + 1);
        } else {
            setIsFinished(true);
        }
    };

    // --- BAGIAN UPDATE: MENYIMPAN SKOR SAAT SELESAI ---
    if (isFinished) {
        // Hitung skor 0-100
        const finalScore = Math.round((score / quizQuestions.length) * 100);
        
        // Simpan ke LocalStorage agar bisa dibaca di Halaman Rapor
        localStorage.setItem('quizResult', JSON.stringify({
            score: finalScore,
            correct: score,
            total: quizQuestions.length,
            date: new Date().toLocaleDateString()
        }));

        return (
            <div className="magic-gradient min-h-screen flex items-center justify-center p-8">
                <div 
                    className="card-glow neon-border p-8 rounded-xl text-center max-w-lg w-full"
                    style={{ backgroundColor: cardColor, borderColor: primaryColor }}
                >
                    <h2 className="bubble-font font-bold mb-4" style={{ color: primaryColor, fontSize: `${baseSize * 2}px` }}>
                        Kuis Selesai!
                    </h2>
                    <p style={{ color: textColor, fontSize: `${baseSize * 1.5}px` }} className="mb-6">
                        Skor Kamu: {score} dari {quizQuestions.length}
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
    // ----------------------------------------------------

    if (!currentQuestionData) {
        return <div className="text-white">Loading...</div>;
    }

    const { question, options, correctIndex, explanation } = currentQuestionData;

    const progressPercentage = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;

    return (
        <div className="magic-gradient min-h-screen flex flex-col items-center p-8">
            <div className="w-full max-w-xl relative z-10 pt-10">
                <h1 className="glow-text bubble-font text-center text-white mb-8" style={{ fontSize: `${baseSize * 2.5}px` }}>
                    {quizTitle}
                </h1>

                <div className="mb-8 w-full">
                    <p className="text-white mb-1">Pertanyaan {currentQuestionIndex + 1} dari {quizQuestions.length}</p>
                    <div className="h-2 rounded-full" style={{ backgroundColor: secondaryColor }}>
                        <div 
                            className="h-full rounded-full transition-all duration-500" 
                            style={{ width: `${progressPercentage}%`, backgroundColor: primaryColor }}
                        ></div>
                    </div>
                </div>

                <div 
                    className="card-glow neon-border p-6 rounded-xl w-full"
                    style={{ backgroundColor: cardColor, borderColor: primaryColor }}
                >
                    <p className="mb-6 font-bold" style={{ color: textColor, fontSize: `${baseSize * 1.25}px` }}>
                        {question}
                    </p>

                    <div className="grid grid-cols-1 gap-4">
                        {options.map((option, index) => {
                            const isSelected = index === selectedAnswer;
                            const isCorrectAnswer = index === correctIndex;
                            
                            let bgColor = 'white';
                            let borderColor = secondaryColor;
                            
                            if (showFeedback) {
                                if (isCorrectAnswer) {
                                    bgColor = '#dcfce7'; 
                                    borderColor = '#10b981';
                                } else if (isSelected && !isCorrectAnswer) {
                                    bgColor = '#fee2e2'; 
                                    borderColor = '#ef4444';
                                }
                            }
                            
                            return (
                                <button
                                    key={index}
                                    onClick={() => handleAnswerSelect(index)}
                                    disabled={showFeedback}
                                    className="p-3 text-left rounded-lg border-2 transition-all hover:shadow-lg"
                                    style={{ 
                                        backgroundColor: bgColor, 
                                        borderColor: borderColor,
                                        color: textColor,
                                        cursor: showFeedback ? 'default' : 'pointer'
                                    }}
                                >
                                    {String.fromCharCode(65 + index)}. {option}
                                </button>
                            );
                        })}
                    </div>

                    {showFeedback && (
                        <div className="mt-6">
                            <div className="p-4 rounded-lg mb-4 bg-blue-50 border border-blue-200 text-sm text-blue-800">
                                <strong>Penjelasan:</strong> {explanation}
                            </div>
                            <div className="text-center">
                                <button
                                    onClick={handleNextQuestion}
                                    className="px-6 py-2 rounded-full font-bold text-white transition-colors hover:scale-105"
                                    style={{ backgroundColor: primaryColor }}
                                >
                                    {currentQuestionIndex < quizQuestions.length - 1 ? 'Lanjut →' : 'Lihat Hasil 🎉'}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default QuizScreen;