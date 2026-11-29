import React, { useEffect, useState } from 'react';
import Connector from './App/signalRConnection'
import BasicQuestions from './App/slide-types/multiple-choice/BasicQuestions';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const { newMessage, events } = Connector();
  const [message, setMessage] = useState("initial value");
  useEffect(() => {
    events((_, message) => setMessage(message));
  });

  return (
    <div className="App">
      <header className="App-header">
        <BasicQuestions question={{ image: "img01.jpg", text: "What is the main question" }}

          alternatives={[{ image: "img01.jpg", text: "aaaaa aaaa aaa" },
          { image: "img02.jpg", text: "bbbb bbb bbbb" },
          { image: "img03.jpg", text: "ccc cccc ccc cccc ccc" }
          ]}
        />
      </header>
      <span>message from signalR: <span style={{ color: "green" }}>{message}</span> </span>
      <br />
      <button onClick={() => newMessage((new Date()).toISOString())}>send date </button>

    </div>
  );
}

export default App;
