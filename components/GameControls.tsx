import React from 'react';
import { Multiplier, MULTIPLIER_OPTIONS } from '../types';
import { VolumeUpIcon, ArrowLeftIcon } from './icons';

interface GameControlsProps {
    playsRemaining: number;
    totalPlays: number;
    selectedMultiplier: Multiplier | null;
    onSelectMultiplier: (m: Multiplier) => void;
    onPlay: () => void;
    isSpinning: boolean;
    isApiLoading: boolean;
    isResultShown: boolean;
}

const GameControls: React.FC<GameControlsProps> = ({ 
    playsRemaining, 
    totalPlays, 
    selectedMultiplier, 
    onSelectMultiplier, 
    onPlay,
    isSpinning,
    isApiLoading,
    isResultShown
}) => {
    const canPlay = !isSpinning && !isApiLoading && selectedMultiplier !== null && !isResultShown;
    const controlsDisabled = isSpinning || isApiLoading || isResultShown;
    
    return (
        <div className="w-[360px] bg-[#1F2028] rounded-lg border border-[#353742] flex flex-col p-6 text-white h-full">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-[#c3fb63]">Wheel</h2>
                <div className="text-right">
                    {/* <p className="text-xs text-gray-400">12:12:40</p> */}
                    <p className="font-semibold text-lg">{playsRemaining}/{totalPlays}</p>
                </div>
            </div>

            <div className="mt-6 flex-grow">
                <h3 className="text-gray-400 font-medium mb-3">Choose</h3>
                <div className="grid grid-cols-2 gap-3">
                    {MULTIPLIER_OPTIONS.map(opt => (
                        <button 
                            key={opt.value}
                            onClick={() => onSelectMultiplier(opt.value)}
                            className={`py-3 rounded-lg font-bold text-xl transition-all duration-200 active:scale-95 ${opt.bgColor} ${selectedMultiplier === opt.value ? 'ring-2 ring-green-400 scale-105' : 'hover:opacity-90'}`}
                            disabled={controlsDisabled}
                        >
                            {opt.value}x
                        </button>
                    ))}
                </div>

                <button 
                    onClick={onPlay}
                    disabled={!canPlay}
                    className="w-full mt-6 py-4 bg-green-600 rounded-lg text-xl font-bold tracking-wider hover:bg-green-500 transition-all duration-200 disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    {isResultShown ? 'Round Over' : isApiLoading ? 'Getting result...' : isSpinning ? 'Spinning...' : 'PLAY'}
                </button>
            </div>

            <div className="flex justify-between items-center mt-6 border-t border-[#353742] pt-4">
                {/* <button className="p-2 rounded-md bg-gray-700 hover:bg-gray-600">
                    <VolumeUpIcon className="w-5 h-5" />
                </button> */}
                {/* <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-gray-700 hover:bg-gray-600 text-sm">
                        <ArrowLeftIcon className="w-4 h-4" /> Games
                    </button>
                    <button className="px-3 py-1.5 rounded-md bg-gray-700 hover:bg-gray-600 text-sm">
                        Instructions
                    </button>

                </div> */}
                 
            </div>

             <p className='text-1 font-bold text-[#c3fb63]'>Built by Buy The Dip with 💚 </p>
        </div>
    );
};

export default GameControls;