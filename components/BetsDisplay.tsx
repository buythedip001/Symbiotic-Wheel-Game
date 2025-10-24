/** @jsxRuntime classic */
import React from 'react';
import { Bets, MULTIPLIER_OPTIONS, Multiplier } from '../types';
import { UserIcon, UploadIcon } from './icons';

interface BetsDisplayProps {
    bets: Bets;
    winningMultiplier: Multiplier | null;
}

const BetsDisplay: React.FC<BetsDisplayProps> = ({ bets, winningMultiplier }) => {
    return (
        <div className="w-full flex items-center justify-between gap-4 px-8 py-3 text-white">
            <button className="p-2 rounded-md bg-gray-700 hover:bg-gray-600">
                <UploadIcon className="w-5 h-5" />
            </button>
            <div className="flex-grow grid grid-cols-4 gap-4">
                {MULTIPLIER_OPTIONS.map(opt => {
                     const isWinner = winningMultiplier === opt.value;
                     return (
                         <div 
                            key={opt.value} 
                            className={`flex items-center justify-between px-3 py-1.5 rounded-lg transition-all duration-500 ${opt.iconBg} ${isWinner ? 'ring-2 ring-amber-400 scale-105 shadow-lg shadow-amber-400/20' : ''}`}
                         >
                            <div className="flex items-center gap-2">
                               <div className={`w-6 h-6 rounded-full flex items-center justify-center ${opt.color}`}>
                                    {/* Simplified Snowflake/Star Icon */}
                                    <span className="text-lg font-bold">*</span>
                               </div>
                               <span className={`font-semibold ${opt.textColor}`}>{opt.value}x</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-gray-400">
                                <UserIcon className="w-4 h-4"/>
                                <span>{bets[opt.value] || 0}</span>
                            </div>
                        </div>
                     )
                })}
            </div>
        </div>
    );
};

export default BetsDisplay;