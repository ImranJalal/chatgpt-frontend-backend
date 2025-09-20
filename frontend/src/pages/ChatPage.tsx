import { useState } from 'react';
import ChatInput from '../components/ChatInput';
import ResponseWindow from '../components/ResponseWindow';
import ErrorMessage from '../components/ErrorMessage';

function ChatPage() {
  const [message, setMessage] = useState('');
  const [reply, setReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSend = async () => {
    setLoading(true);
    setError('');
    setReply('');

    try {
      const response = await fetch('http://localhost:3000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Unknown error');
      setReply(data.reply);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ChatInput
        message={message}
        setMessage={setMessage}
        onSend={handleSend}
        loading={loading}
      />
      {reply && <ResponseWindow reply={reply} />}
      {error && <ErrorMessage error={error} />}
    </>
  );
}

export default ChatPage;
