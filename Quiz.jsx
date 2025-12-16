import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const questions = [
    {
        question: "What year did SEVENTEEN debut?",
        options: ["2013", "2014", "2015", "2016"],
        answer: "2015",
    },
    {
        question: "Who is the leader of SEVENTEEN?",
        options: ["Hoshi", "S.Coups", "Woozi", "Jeonghan"],
        answer: "S.Coups",
    },
    {
        question: "Which song is NOT a title track?",
        options: ["Adore U", "Very Nice", "Snap Shoot", "Don't Wanna Cry"],
        answer: "Snap Shoot", // Usually promoted B-side but not main title
    },
    {
        question: "What is the name of SEVENTEEN's fandom?",
        options: ["Monbebe", "Carat", "Stay", "Once"],
        answer: "Carat",
    },
    {
        question: "How many members are in the Hip-Hop Team?",
        options: ["3", "4", "5", "13"],
        answer: "4",
    }
];

const Quiz = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showScore, setShowScore] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);

    const handleAnswerClick = (option) => {
        setSelectedOption(option);

        // Delay to show feedback
        setTimeout(() => {
            if (option === questions[currentQuestion].answer) {
                setScore(score + 1);
            }

            const nextQuestion = currentQuestion + 1;
            if (nextQuestion < questions.length) {
                setCurrentQuestion(nextQuestion);
                setSelectedOption(null);
            } else {
                setShowScore(true);
            }
        }, 500);
    };

    const resetQuiz = () => {
        setCurrentQuestion(0);
        setScore(0);
        setShowScore(false);
        setSelectedOption(null);
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 p-4">
            <div className="w-full max-w-lg">
                <h1 className="text-3xl font-bold text-center mb-8 text-brand-serenity">Carat Quiz Challenge</h1>

                <motion.div
                    className="bg-white rounded-3xl shadow-xl overflow-hidden"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                >
                    {showScore ? (
                        <div className="p-12 text-center">
                            <h2 className="text-2xl font-bold mb-4">Quiz Completed!</h2>
                            <p className="text-lg text-gray-600 mb-6">
                                You scored <span className="text-4xl font-bold text-brand-rosequartz block mt-2">{score} / {questions.length}</span>
                            </p>
                            <div className="mb-8">
                                {score === questions.length ? (
                                    <p className="text-brand-serenity font-bold">💎 Perfect! You are a true Carat! 💎</p>
                                ) : score > questions.length / 2 ? (
                                    <p className="text-brand-serenity">Great job! Keep streaming!</p>
                                ) : (
                                    <p className="text-gray-400">Nice try! Time to re-watch Going Seventeen!</p>
                                )}
                            </div>
                            <button
                                onClick={resetQuiz}
                                className="px-8 py-3 bg-gradient-to-r from-brand-rosequartz to-brand-serenity text-white rounded-full font-bold hover:shadow-lg transition-shadow"
                            >
                                Play Again
                            </button>
                        </div>
                    ) : (
                        <div className="p-8">
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-sm font-bold text-gray-400">Question {currentQuestion + 1}/{questions.length}</span>
                                <span className="text-xs px-2 py-1 bg-brand-rosequartz/10 text-brand-rosequartz rounded-lg font-bold">Knowledge Check</span>
                            </div>

                            <h3 className="text-xl font-bold text-gray-800 mb-8 h-16 flex items-center">
                                {questions[currentQuestion].question}
                            </h3>

                            <div className="space-y-3">
                                {questions[currentQuestion].options.map((option) => (
                                    <motion.button
                                        key={option}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => handleAnswerClick(option)}
                                        disabled={selectedOption !== null}
                                        className={`w-full p-4 text-left rounded-xl border-2 transition-all font-medium ${selectedOption === option
                                                ? 'border-brand-serenity bg-brand-serenity/10 text-brand-serenity'
                                                : 'border-gray-100 hover:border-brand-rosequartz hover:bg-brand-rosequartz/5 text-gray-600'
                                            }`}
                                    >
                                        {option}
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default Quiz;
