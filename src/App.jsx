import { useState } from 'react'
import './App.css'

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const API_KEY = import.meta.env.VITE_APP_OPENAI_API_KEY;

  const APIBody = {
    "model": "gpt-5-nano",
    "input": question,
    "store": true
  }

  async function callOpenAIAPI(){
    console.log("Calling OpenAI API with question: ", question);
    await fetch(" https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify(APIBody)
    }).then((data) => { 
        return data.json()
    }).then((data) => {
        console.log(data);
        setAnswer(
          (data.output ?? [])
            .flatMap(block => block.content ?? [])
            .filter(item => item?.type === 'output_text')
            .map(item => item.text)
            .join('\n')
          );

  });
}

  console.log(question);
  return (
    <div className="App">
      <div>
        <textarea 
          onChange={(e) => setQuestion(e.target.value)}
          placeholder='Paste your question here...'
          cols={50}
          rows={10}
        />
      </div>
      <div>
        <button
          onClick={callOpenAIAPI}
        >
          Get the answer
        </button>
        { answer !== "" ? 
          <p>{answer}</p>
          :
          null
      }
      </div>
    </div> 
  )
}

export default App
