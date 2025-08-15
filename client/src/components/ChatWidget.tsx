import { useState } from "react";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(true);
  const [messages, setMessages] = useState<{ text: string; from: "user" | "bot" }[]>([
    { text: "hello", from: "user" },
    { text: "This is a response from the chatbot.", from: "bot" },
    { text: "this example of chat", from: "user" },
    { text: "This is a response from the chatbot.", from: "bot" },
    { text: "design with tailwind", from: "user" },
    { text: "This is a response from the chatbot.", from: "bot" },
  ]);
  const [input, setInput] = useState("");

  const toggleChatbox = () => setIsOpen(!isOpen);

  const addUserMessage = (text: string) => {
    setMessages((prev) => [...prev, { text, from: "user" }]);
    respondToUser(text);
  };

  const respondToUser = (text: string) => {
    setTimeout(() => {
      setMessages((prev) => [...prev, { text: "This is a response from the chatbot.", from: "bot" }]);
    }, 500);
  };

  const handleSend = () => {
    if (input.trim() !== "") {
      addUserMessage(input);
      setInput("");
    }
  };

  return (
    <>
      {/* Chat Button */}
      <div className="fixed bottom-0 right-0 mb-4 mr-4">
        <button
          onClick={toggleChatbox}
          className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition duration-300 flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Chat with Admin Bot
        </button>
      </div>

      {/* Chat Box */}
      {isOpen && (
        <div className="fixed bottom-16 right-4 w-96">
          <div className="bg-white shadow-md rounded-lg max-w-lg w-full">
            {/* Header */}
            <div className="p-4 border-b bg-blue-500 text-white rounded-t-lg flex justify-between items-center">
              <p className="text-lg font-semibold">Admin Bot</p>
              <button
                onClick={toggleChatbox}
                className="text-gray-300 hover:text-gray-400 focus:outline-none focus:text-gray-400"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div className="p-4 h-80 overflow-y-auto" id="chatbox">
              {messages.map((msg, idx) => (
                <div key={idx} className={`mb-2 ${msg.from === "user" ? "text-right" : ""}`}>
                  <p
                    className={`rounded-lg py-2 px-4 inline-block ${
                      msg.from === "user"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {msg.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t flex">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyUp={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type a message"
                className="w-full px-3 py-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleSend}
                className="bg-blue-500 text-white px-4 py-2 rounded-r-md hover:bg-blue-600 transition duration-300"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}