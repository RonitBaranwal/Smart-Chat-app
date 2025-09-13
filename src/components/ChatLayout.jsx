import React, { useState } from "react";
import Sidebar from "./SideBar.jsx";
import ChatWindow from "./ChatWindow.jsx";
import NewChatModal from "../Modals/NewChatModal.jsx";

const initialMessages = [
    {
        id: 1,
        sender: "Ronit",
        text: "Did you join last night’s LeetCode contest? That DP problem was so tough.",
        type: "other",
    },
    {
        id: 2,
        sender: "You",
        text: "Yeah, I solved the first two, but my DP solution kept timing out.",
        type: "self",
    },
    {
        id: 3,
        sender: "Ronit",
        text: "Same here! Later I found out prefix sums with memoization was the trick.",
        type: "other",
    },
];

export default function ChatLayout() {
    const [chats, setChats] = useState([
        { id: 1, title: "Ronit", messages: initialMessages },
    ]);
    const [activeChatId, setActiveChatId] = useState(1);
    const [showNewChatModal, setShowNewChatModal] = useState(false);

    const activeChat = chats.find((c) => c.id === activeChatId);

    const handleCreateChat = (name) => {
        const newChat = {
            id: Date.now(),
            title: `${name}`,
            messages: [],
        };
        setChats([newChat, ...chats]);
        setActiveChatId(newChat.id);
    };

    const handleClearChats = () => {
        setChats([]);
        setActiveChatId(null);
    };

    const handleSelectChat = (id) => {
        setActiveChatId(id);
    };

    const handleSendMessage = (text) => {
        setChats((prev) =>
            prev.map((chat) =>
                chat.id === activeChatId
                    ? {
                          ...chat,
                          messages: [
                              ...chat.messages,
                              {
                                  id: chat.messages.length + 1,
                                  sender: "You",
                                  text,
                                  type: "self",
                              },
                          ],
                      }
                    : chat
            )
        );
    };

    return (
        <div className='flex h-screen bg-[#0f0f1a] text-white'>
            <Sidebar
                chats={chats}
                activeChatId={activeChatId}
                onNewChat={() => setShowNewChatModal(true)}
                onClearChats={handleClearChats}
                onSelectChat={handleSelectChat}
            />
            <ChatWindow chat={activeChat} onSendMessage={handleSendMessage} />

            {showNewChatModal && (
                <NewChatModal
                    onClose={() => setShowNewChatModal(false)}
                    onCreate={handleCreateChat}
                />
            )}
        </div>
    );
}
