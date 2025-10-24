import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import GameControls from './components/GameControls';
import WheelDisplay from './components/WheelDisplay';
import BetsDisplay from './components/BetsDisplay';
import { Multiplier, Bets } from './types';
import { getSpinResult } from './services/geminiService';

const ROUND_TIME = 20;

// Segment mapping for the wheel visuals
// 36 segments, 10 degrees each
// This helps map a winning multiplier to a visual segment on the wheel
const SEGMENT_MAP: { [key in Multiplier]: number[] } = {
    48: [0], // 1 segment at 0-10 deg
    6: [2, 10, 26], // 3 segments
    3: [4, 8, 14, 20, 28, 32], // 6 segments
    2: [1,3,5,6,7,9,11,12,13,15,16,17,18,19,21,22,23,24,25,27,29,30,31,33,34,35] // 26 segments
};

const App: React.FC = () => {
    const [balance, setBalance] = useState(418);
    const [totalArcadePoints, setTotalArcadePoints] = useState(0);
    const [todayPoints, setTodayPoints] = useState(0);
    const [playsRemaining, setPlaysRemaining] = useState(20);
    
    const [selectedMultiplier, setSelectedMultiplier] = useState<Multiplier | null>(null);
    const [bets, setBets] = useState<Bets>({});

    const [isSpinning, setIsSpinning] = useState(false);
    const [isApiLoading, setIsApiLoading] = useState(false);
    const [rotation, setRotation] = useState(0);
    const [timeLeft, setTimeLeft] = useState(ROUND_TIME);
    const [lastResult, setLastResult] = useState<{ winner: Multiplier | null; winnings: number | null }>({ winner: null, winnings: null });
    const [spinDuration, setSpinDuration] = useState(6);


    const resetRound = useCallback(() => {
        setBets({});
        setSelectedMultiplier(null);
        setTimeLeft(ROUND_TIME);
        setIsSpinning(false);
        setLastResult({ winner: null, winnings: null });
    }, []);

    useEffect(() => {
        if (isSpinning || isApiLoading || lastResult.winner) return;

        const timer = setInterval(() => {
            setTimeLeft(prevTime => {
                if (prevTime <= 1) {
                    clearInterval(timer);
                    console.log("Time's up! Resetting round.");
                    resetRound();
                    return ROUND_TIME;
                }
                return prevTime - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [isSpinning, isApiLoading, resetRound, lastResult.winner]);


    const handleSelectMultiplier = (m: Multiplier) => {
        if (isSpinning || isApiLoading || lastResult.winner) return;

        setSelectedMultiplier(m);
        // In this game, each selection is a bet of 1
        setBets(prevBets => ({
            ...prevBets,
            [m]: (prevBets[m] || 0) + 1
        }));
    };

    const handlePlay = async () => {
        if (!selectedMultiplier || isSpinning || isApiLoading || playsRemaining <= 0 || lastResult.winner) return;
        
        setIsApiLoading(true);
        const winner = await getSpinResult();
        setIsApiLoading(false);
        
        const duration = 5 + Math.random() * 2; // Random duration between 5 and 7 seconds
        setSpinDuration(duration);

        setIsSpinning(true);
        setPlaysRemaining(p => p - 1);
        
        // Calculate rotation
        const winnerSegments = SEGMENT_MAP[winner];
        const randomSegmentIndex = winnerSegments[Math.floor(Math.random() * winnerSegments.length)];
        const segmentAngle = 10;
        // Center the pin within the segment, with a little jitter
        const targetAngle = (randomSegmentIndex * segmentAngle) + (segmentAngle / 2) + (Math.random() * 6 - 3);
        
        // Add multiple full rotations for visual effect
        const newRotation = rotation - (rotation % 360) + (360 * 5) - targetAngle;
        setRotation(newRotation);

        // Handle game logic after spin animation
        setTimeout(() => {
            console.log(`Wheel landed on ${winner}x`);
            const betCount = bets[winner] || 0;
            let winnings = 0;
            
            if (betCount > 0) {
                // Assuming each bet costs 1, and winnings are multiplier * bet count
                winnings = betCount * winner;
                console.log(`You won ${winnings} points!`);
                setBalance(b => b + winnings);
                setTotalArcadePoints(p => p + winnings);
                setTodayPoints(p => p + winnings);
            } else {
                 console.log(`No bet on ${winner}x.`);
            }
            setIsSpinning(false);
            setLastResult({ winner, winnings });
        }, duration * 1000 + 500); // A bit longer than the transition duration
    };

    return (
        <div className="bg-[#101118] min-h-screen w-full flex flex-col items-center overflow-hidden bg-gradient-to-br from-[#101118] via-[#1F2028] to-[#101118]">
            <Header totalPoints={totalArcadePoints} todayPoints={todayPoints} balance={balance} />
            <main className="flex-grow w-full max-w-7xl flex gap-6 items-center p-6">
                <GameControls 
                    playsRemaining={playsRemaining}
                    totalPlays={20}
                    selectedMultiplier={selectedMultiplier}
                    onSelectMultiplier={handleSelectMultiplier}
                    onPlay={handlePlay}
                    isSpinning={isSpinning}
                    isApiLoading={isApiLoading}
                    isResultShown={lastResult.winner !== null}
                />
                <div className="flex-grow flex flex-col h-full bg-[#1F2028] rounded-lg border border-[#353742]">
                    <WheelDisplay 
                        rotation={rotation}
                        isSpinning={isSpinning}
                        timeLeft={timeLeft}
                        lastResult={lastResult}
                        onPlayAgain={resetRound}
                        spinDuration={spinDuration}
                    />
                    <BetsDisplay 
                        bets={bets}
                        winningMultiplier={lastResult.winner} 
                    />
                </div>
            </main>
        </div>
    );
}

export default App;
