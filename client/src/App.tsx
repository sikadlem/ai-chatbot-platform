import ChatWidget from "./components/ChatWidget";

function App() {
  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <h1 className="text-2xl font-bold">AI Customer Support Platform</h1>
      <ChatWidget />
    </div>
  );
}

export default App;