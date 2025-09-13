import React, { useEffect, useRef, useState } from "react";

export default function NewChatModal({ onClose, onCreate }) {
    const [name, setName] = useState("");
    const inputRef = useRef(null);
    useEffect(() => {
        // Focus the input when modal is mounted
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, []);
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        onCreate(name.trim());
        setName("");
        onClose();
    };

    return (
        <div className='fixed inset-0 flex items-center justify-center bg-black/60 z-50'>
            <div className='bg-[#1c1c28] rounded-2xl shadow-lg w-96 p-6'>
                <h2 className='text-lg font-semibold mb-4 text-white'>
                    Start a New Chat
                </h2>

                <form onSubmit={handleSubmit} className='space-y-4'>
                    <input
                        type='text'
                        ref={inputRef}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder='Enter participant name'
                        className='w-full p-2 rounded-lg bg-gray-800 text-white outline-none focus:ring-2 focus:ring-purple-500'
                    />

                    <div className='flex justify-end gap-2'>
                        <button
                            type='button'
                            onClick={onClose}
                            className='px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition'
                        >
                            Cancel
                        </button>
                        <button
                            type='submit'
                            className='px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 transition text-white'
                        >
                            Create
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
