import React from "react";

function Navbar() {
    return (
        <>
            <div className="bg-gray-800 text-white max-w-screen-2xl mx-auto container px-6 py-3 md:px-40 shadow-lg h-16 fixed top-0 left-0 right-0 z-50">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl cursor-pointer font-bold hover:text-green-400 transition-colors duration-300">
                        Empower<span className="text-3xl text-green-500">Her</span>
                    </h1>
                    <h1 className="mt-1 text-2xl cursor-pointer font-bold hover:scale-110 hover:text-green-400 transition-transform duration-300">
                        Home
                    </h1>
                </div>
            </div>
        </>
    );
}

export default Navbar;
