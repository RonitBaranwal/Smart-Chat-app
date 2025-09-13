import React, { useState } from "react";
import { Send, MoreVertical, FileText, Sparkles } from "lucide-react";
import SummaryModal from "../Modals/SummaryModal.jsx";
import SmartReplyModal from "../Modals/SmartReplyModal.jsx";

export default function ChatWindow({ chat, onSendMessage }) {
    const [input, setInput] = useState("");
    const [summary, setSummary] = useState(null);
    const [smartReplyOpen, setSmartReplyOpen] = useState(false);

    const handleSmartReplySelect = (reply) => {
        setInput(reply); // put suggestion into input bar
        setSmartReplyOpen(false); // close modal
    };

    const handleSend = () => {
        if (!input.trim()) return;
        onSendMessage(input);
        setInput("");
    };

    const handleSummarize = () => {
        setSummary(
            "Ronit and You discussed the LeetCode contest. Both solved the easy problems but struggled with the DP one, which required prefix sums with memoization."
        );
    };

    const handleIcebreaker = () => {
        const icebreaker =
            "Hey 👋 just wanted to check in, how’s everything going?";
        onSendMessage(icebreaker);
    };

    if (!chat) {
        return (
            <div className='flex-1 flex items-center justify-center text-gray-500'>
                No active chat. Create a new one from the sidebar.
            </div>
        );
    }

    return (
        <div className='flex-1 flex flex-col'>
            {/* Header */}
            <div className='flex items-center justify-between px-4 py-3 border-b border-gray-800 bg-[#1c1c28]'>
                <div className='flex items-center space-x-3'>
                    <div className='w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-lg font-bold'>
                        {chat.title.charAt(0)}
                    </div>
                    <div>
                        <h2 className='text-lg font-semibold'>{chat.title}</h2>
                        <p className='text-sm text-gray-400'>Active</p>
                    </div>
                </div>
                <MoreVertical className='text-gray-400 cursor-pointer' />
            </div>

            {/* Messages */}
            <div className='flex-1 overflow-y-auto p-4 space-y-3'>
                {chat.messages.length === 0 ? (
                    <div className='text-gray-500 text-sm text-center mt-10'>
                        No messages yet. Start typing below!
                    </div>
                ) : (
                    chat.messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={`flex ${
                                msg.type === "self"
                                    ? "justify-end"
                                    : "justify-start"
                            }`}
                        >
                            <div
                                className={`max-w-xs px-4 py-2 rounded-2xl text-sm shadow-md ${
                                    msg.type === "self"
                                        ? "bg-purple-600 text-white rounded-br-none"
                                        : "bg-gray-700 text-gray-100 rounded-bl-none"
                                }`}
                            >
                                <p>{msg.text}</p>
                                <span className='block text-xs text-gray-300 mt-1'>
                                    {msg.sender}
                                </span>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Action Buttons */}
            <div className='p-3 border-t border-gray-800 bg-[#181825] flex justify-end gap-2'>
                {chat.messages.length === 0 ? (
                    <button
                        onClick={handleIcebreaker}
                        className='flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-sm text-white transition'
                    >
                        <Sparkles size={16} />
                        Generate Icebreaker
                    </button>
                ) : (
                    <>
                        <button
                            onClick={handleSummarize}
                            className='flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-sm text-gray-200 transition'
                        >
                            <FileText size={16} />
                            Summarize Thread
                        </button>

                        <button
                            onClick={() => setSmartReplyOpen(true)}
                            className='flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-sm text-white transition'
                        >
                            AI Smart Reply
                        </button>
                    </>
                )}
            </div>

            {/* Modals */}
            {summary && (
                <SummaryModal
                    summary={summary}
                    onClose={() => setSummary(null)}
                />
            )}
            {smartReplyOpen && (
                <SmartReplyModal
                    onSelect={handleSmartReplySelect}
                    onClose={() => setSmartReplyOpen(false)}
                />
            )}

            {/* Input */}
            <div className='flex items-center gap-2 p-4 border-t border-gray-800 bg-[#1c1c28]'>
                <input
                    type='text'
                    value={input}
                    placeholder='Type a message...'
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            e.preventDefault();
                            handleSend();
                        }
                    }}
                    className='flex-1 p-2 rounded-xl bg-gray-800 text-white outline-none focus:ring-2 focus:ring-purple-500'
                />
                <button
                    onClick={handleSend}
                    className='p-2 bg-purple-600 rounded-xl hover:bg-purple-700 transition'
                >
                    <Send size={20} />
                </button>
            </div>
        </div>
    );
}
