import React from "react";
import { Plus, Trash2 } from "lucide-react";

export default function SideBar({
    chats,
    activeChatId,
    onNewChat,
    onClearChats,
    onSelectChat,
}) {
    return (
        <div className='w-64 bg-[#1c1c28] flex flex-col border-r border-gray-800'>
            {/* Header */}
            <div className='flex items-center justify-between px-4 py-3 border-b border-gray-700'>
                <h2 className='font-semibold'>Chats</h2>
                <button
                    onClick={onNewChat}
                    className='p-1 bg-purple-600 rounded-lg hover:bg-purple-700 transition'
                >
                    <Plus size={18} />
                </button>
            </div>

            {/* Chat List */}
            <div className='flex-1 overflow-y-auto'>
                {chats.length === 0 ? (
                    <div className='text-gray-500 text-sm text-center mt-4'>
                        No chats yet
                    </div>
                ) : (
                    chats.map((chat) => (
                        <div
                            key={chat.id}
                            onClick={() => onSelectChat(chat.id)}
                            className={`px-4 py-3 cursor-pointer border-b border-gray-800 ${
                                chat.id === activeChatId
                                    ? "bg-purple-800 text-white"
                                    : "hover:bg-gray-700 text-gray-300"
                            }`}
                        >
                            {chat.title}
                        </div>
                    ))
                )}
            </div>

            {/* Clear Button */}
            <button
                onClick={onClearChats}
                className='m-3 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 transition rounded-lg px-3 py-2 text-sm'
            >
                <Trash2 size={16} /> Clear All Chats
            </button>
        </div>
    );
}
