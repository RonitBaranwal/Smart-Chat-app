import React from "react";

export default function SmartReplyModal({ onSelect, onClose }) {
    const suggestions = [
        "Sounds good! ",
        "Let's sync later today.",
        "I'll check and get back to you.",
        "Great idea — let's try it!",
        "I'm not sure, could you clarify?",
        "Yes, that works for me ",
    ];

    return (
        <div className='fixed inset-0 flex items-center justify-center bg-black/60 z-50'>
            <div className='bg-[#1c1c28] rounded-2xl shadow-lg w-96 p-6'>
                <h2 className='text-lg font-semibold mb-4 text-white'>
                    Smart Suggestions
                </h2>

                <div className='space-y-2'>
                    {suggestions.map((reply, index) => (
                        <button
                            key={index}
                            onClick={() => onSelect(reply)}
                            className='w-full text-left px-3 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-gray-200 transition'
                        >
                            {reply}
                        </button>
                    ))}
                </div>

                <div className='flex justify-end mt-6'>
                    <button
                        onClick={onClose}
                        className='px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 transition text-white'
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
