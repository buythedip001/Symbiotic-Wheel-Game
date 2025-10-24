import React from 'react';
import { PinIcon } from './icons';
import { Multiplier } from '../types';

// Generated with a helper script, simplified for brevity
const WHEEL_GRADIENT = "conic-gradient(from -2.5deg, #7f1d1d 0 10deg, #1e3a8a 10deg 20deg, #f59e0b 20deg 30deg, #ca8a04 30deg 40deg, #f59e0b 40deg 50deg, #1e3a8a 50deg 60deg, #ca8a04 60deg 70deg, #1e3a8a 70deg 80deg, #f59e0b 80deg 90deg, #ca8a04 90deg 100deg, #1e3a8a 100deg 110deg, #f59e0b 110deg 120deg, #1e3a8a 120deg 130deg, #ca8a04 130deg 140deg, #f59e0b 140deg 150deg, #1e3a8a 150deg 160deg, #ca8a04 160deg 170deg, #f59e0b 170deg 180deg, #1e3a8a 180deg 190deg, #ca8a04 190deg 200deg, #f59e0b 200deg 210deg, #1e3a8a 210deg 220deg, #ca8a04 220deg 230deg, #f59e0b 230deg 240deg, #1e3a8a 240deg 250deg, #ca8a04 250deg 260deg, #f59e0b 260deg 270deg, #1e3a8a 270deg 280deg, #ca8a04 280deg 290deg, #f59e0b 290deg 300deg, #1e3a8a 300deg 310deg, #ca8a04 310deg 320deg, #f59e0b 320deg 330deg, #1e3a8a 330deg 340deg, #ca8a04 340deg 350deg, #f59e0b 350deg 360deg)";

interface WheelDisplayProps {
    rotation: number;
    isSpinning: boolean;
    timeLeft: number;
    lastResult: { winner: Multiplier | null; winnings: number | null };
    onPlayAgain: () => void;
    spinDuration: number;
}

const WheelDisplay: React.FC<WheelDisplayProps> = ({ rotation, isSpinning, timeLeft, lastResult, onPlayAgain, spinDuration }) => {
    const showResult = !isSpinning && lastResult.winner !== null;

    return (
        <div className="flex-grow flex items-center justify-center relative p-12">
            <PinIcon className="w-12 h-12 text-amber-400 absolute top-[calc(50%-220px)] left-1/2 -translate-x-1/2 z-20 drop-shadow-lg" />
            
            <div className="w-[400px] h-[400px] rounded-full p-4 bg-[#101118] shadow-2xl relative">
                <div 
                    className="w-full h-full rounded-full border-8 border-gray-900"
                    style={{
                        background: WHEEL_GRADIENT,
                        transform: `rotate(${rotation}deg)`,
                        transition: isSpinning ? `transform ${spinDuration}s cubic-bezier(0.175, 0.885, 0.32, 1.275)` : 'none',
                    }}
                >
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-56 h-56 bg-black/80 rounded-full border-4 border-gray-600 flex flex-col items-center justify-center text-white text-center p-4">
                        {showResult ? (
                            <div className="animate-fade-in">
                                <p className="font-bold text-lg text-amber-400">{lastResult.winner}x Winner!</p>
                                {lastResult.winnings !== null && lastResult.winnings > 0 ? (
                                    <p className="text-2xl font-bold my-2 text-green-400">You won {lastResult.winnings}!</p>
                                ) : (
                                    <p className="text-lg my-2 text-gray-400">No winning bet.</p>
                                )}
                                <button 
                                    onClick={onPlayAgain}
                                    className="mt-3 px-4 py-2 bg-blue-600 rounded-lg font-semibold hover:bg-blue-500 transition-colors"
                                >
                                    Play Again
                                </button>
                            </div>
                        ) : (
                            <>
                                <span className="text-gray-400 text-sm">Remaining time:</span>
                                <span className="text-4xl font-bold tracking-widest">
                                   00:{timeLeft.toString().padStart(2, '0')}
                                </span>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WheelDisplay;
