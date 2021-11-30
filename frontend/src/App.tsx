import React, { useEffect, useState } from 'react';
import BasicQuestions from './App/slide-types/multiple-choice/BasicQuestions';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Button from '@restart/ui/esm/Button';
import hubConnector from './App/signalRConnection'





function App() {
  const [text, setText] = useState("");
  const { newMessage, events } = hubConnector();

  useEffect(() => {
    const handelReceiveMessage = (username: string, message: string) => {
      setText(message)
    }

    events(handelReceiveMessage);

  })

  return (
    <div className="App">
      <header className="App-header">
        <BasicQuestions question={{ image: "img01.jpg", text: "What is the main question" }}

          alternatives={[{ image: "img01.jpg", text: "aaaaa aaaa aaa" },
          { image: "img02.jpg", text: "bbbb bbb bbbb" },
          { image: "img03.jpg", text: "ccc cccc ccc cccc ccc" }
          ]}
        />

        <Button onClick={() => newMessage(Date.now().toString())} >foo</Button>
        <p>{text}</p>
      </header>
    </div>
  );
}

export default App;
