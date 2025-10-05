/* eslint-disable no-unused-vars */
import './App.css';
import React, {useEffect, useState} from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Question from './components/Question';
import Results from './components/Results';
import UserForm from './components/UserForm';
import UserProvider from './components/UserContext';

function App() {
  const questions = [
    {
      question: "What's your favorite color?",
      options: ["Red 🔴", "Blue 🔵", "Green 🟢", "Yellow 🟡"],
    },
  ];
  const keywords = {
    Fire: "fire",
    Water: "water",
    Earth: "earth",
    Air: "air",
  };
  const elements = {
    "Red 🔴": "Fire",
    "Blue 🔵": "Water",
    "Green 🟢": "Earth",
    "Yellow 🟡": "Air",
    // Continue mapping all your possible options to a keyword
  };


  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [userName, setUserName] = useState("");
  const [element, SetElement] = useState("");
  const [artwork, setArtwork] = useState(null);

  function handleAnswer(answer) {
    setAnswers([...answers, answer]);
    setCurrentQuestionIndex(currentQuestionIndex + 1);

  };

  function handleUserFormSubmit(name) {
    setUserName(name);
  };

  function determineElement(answers) {
    const counts = {};
    answers.forEach(function(answer) {
      const element = elements[answer];
      counts[element] = (counts[element] || 0) + 1;
    });

    return Object.keys(counts).reduce(function(a, b) {
      return counts[a] > counts[b] ? a : b
    });
  };

  async function fetchArtwork(keyword) {
    const response = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&q=${keyword}`);
    const responseData = await response.json();
    if(responseData.total > 0) {
      const objectId = responseData.objectIDs[0];
      const objectRes = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectId}`);
      const objectData = await objectRes.json();
      setArtwork(objectData);
    } else {
      setArtwork(null);
    }
    
  } 

  useEffect( () => {
    if(currentQuestionIndex === questions.length) {
      const selectedElement = determineElement(answers);
      SetElement(selectedElement);
      fetchArtwork(keywords[selectedElement]);
    }

  }, [currentQuestionIndex] );



  return (
  <BrowserRouter>
    <UserProvider>
      <Header />
      <Routes>
        <Route path="/"  exact element={<UserForm/> } />
        <Route path="/quiz" exact element={
          currentQuestionIndex < questions.length ? (
            <Question 
            question={questions[currentQuestionIndex].question}
            options={questions[currentQuestionIndex].options}
            onAnswer={handleAnswer}
            />
          ) : (
            <Results element={element} artwork={artwork} />
          )
        } />
      </Routes>
    </UserProvider>
  </BrowserRouter>
  );
}

export default App
