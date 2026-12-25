import { useChat } from "./Chat.jsx";

/* opens the chat with a question already asked */
export default function AskButton({ topic, question, className, children }) {
  const { ask } = useChat();
  return (
    <button type="button" className={className} onClick={() => ask(question, topic)}>
      {children}
    </button>
  );
}
