
import React from 'react';
import { CoinIcon, BriefcaseIcon, ChevronDownIcon } from './icons';
import logo from './image/logo.png';

interface HeaderProps {
    totalPoints: number;
    todayPoints: number;
    balance: number;
}

const Header: React.FC<HeaderProps> = ({ totalPoints, todayPoints, balance }) => {
    return (
        <header className="w-full px-8 py-4 bg-[#1F2028]/50 border-b border-[#353742] flex items-center justify-around text-white">
            <div className="flex items-center gap-10">
                <img src={logo} alt="Symbiotic Arcade Logo" className="w-12 h-12"/>
                <h1 className="text-3xl font-bold tracking-wider">
                    <span className="text-[#c3fb63]"> SYMBIOTIC </span>
                    <span className="text-white"> WHEEL </span>
                </h1>
                <div className="flex items-center gap-12 text-sm text-gray-400">
                    <div>
                        <span className="font-medium">Total arcade points</span>
                        <p className="text-lg font-semibold text-white">{totalPoints}</p>
                    </div>
                    <div>
                        <span className="font-medium">Today</span>
                        <p className="text-lg font-semibold text-white">{todayPoints}</p>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-[#101118] px-3 py-1.5 rounded-full border border-[#353742]">
                    <CoinIcon className="w-6 h-6 text-amber-400" />
                    <span className="font-semibold">{balance}</span>
                    <ChevronDownIcon className="w-4 h-4 text-gray-400" />
                </div>
            </div>
        </header>
    );
};

export default Header;
