import React from 'react';
import { ChevronLeft } from 'lucide-react';

export default function Home() {
    return (
        <div className="flex flex-col bg-background">
            <div className="text-white text-center">
                <h1 className="text-4xl font-bold text-white mb-6">Welcome, Matilde!</h1>
            </div>
            <div classname="flex flex-box height-60 width-100 bg-primary items-center">
                <div classname=" left-10 bg-white/60">
                    <ChevronLeft />
                </div>
            </div>
        </div>
    );
}