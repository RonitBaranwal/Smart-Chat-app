import React from "react";

export default function SummaryModal({ summary, onClose }) {
    return (
        <div className='fixed inset-0 flex items-center justify-center bg-black/60 z-50'>
            <div className='bg-[#1c1c28] rounded-2xl shadow-lg w-96 p-6'>
                <h2 className='text-lg font-semibold mb-4 text-white'>
                    Chat Summary
                </h2>

                <p className='text-gray-200 text-sm leading-relaxed'>
                    {summary}
                </p>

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
