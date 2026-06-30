import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const useSocket = (serverUrl) => {
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const newSocket = io(serverUrl || 'http://localhost:5000');
    setSocket(newSocket);

    return () => newSocket.close();
  }, [serverUrl]);

  return socket;
};

export default useSocket;
