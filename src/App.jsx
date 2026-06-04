// import Greet from "./components/Greet";
import Header from "./components/Header";
import "./App.css";
import JokeCard from "./components/JokeCard";
import { useState, useEffect } from "react";
// import StudentForm from "./components/StudentForm";
import SaveJokes from "./components/SaveJokes";

// Komponentët duhet të fillojnë me shkronjë të madhe (p.sh. Greet)

// Një komponent duhet të kthejë (return) vetëm një element prind (parent element)

const title = "Joke Classroom";
const API_URL = "http://www.official-joke-api.appspot.com";

function App() {
  // const jokes = [
  //   {
  //     id: 1,
  //     setup: "Why did the developer go broke?",
  //     punchline: "Because he used up all his cache.",
  //   },
  //   {
  //     id: 2,
  //     setup: "Why do JavaScript developers wear glasses?",
  //     punchline: "Because they don't C#.",
  //   },
  //   {
  //     id: 3,
  //     setup: "Why was the function sad?",
  //     punchline: "Because nobody called it.",
  //   },
  // ];

  // const [studentName, setStudentName] = useState("");

  const [savedJokes, setSavedJokes] = useState([]);
  const [randomJoke, setRandomjoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // const handleNameChange = (event) => {
  //   setStudentName(event.target.value);
  // };

  const handleSaveJoke = (joke) => {
    // console.log(joke);
    setSavedJokes([...savedJokes, joke]);

    // console.log(savedJokes);
  };

  const handleDeleteJoke = (jokeFromDelete) => {
    const filteredJokes = savedJokes.filter((savedJoke) => {
      return savedJoke.id !== jokeFromDelete.id;
    });

    setSavedJokes(filteredJokes);

    // console.log(filteredJokes);
  };

  // Kur punojmë me API duhet t'i kemi parasysh 3 gjendje:
  // 1. Loading
  // 2. Error
  // 3. Success

  useEffect(() => {
    const handleGetRandomJoke = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`${API_URL}/random_joke`);

        const data = await response.json();

        console.log(data);

        setRandomjoke(data);
      } catch (error) {
        setError("Something went wrong", error);
      } finally {
        setLoading(false);
      }
    };

    handleGetRandomJoke();
  }, []);

  return (
    <div>
      {/* <Greet /> */}

      {/* React e njeh <greet /> si HTML tag dhe jo si komponent,
          prandaj duhet të përdorim <Greet /> */}

      <Header title={title} subtitle="Learn React with funny jokes" />

      {/* <Header title="New title" subtitle="Hello World" /> */}

      {/* <StudentForm
        studentName={studentName}
        handleNameChange={handleNameChange}
      /> */}

      {/* <button disabled={loading} onClick={handleGetRandomJoke}>
        {loading ? "Loading..." : "Get Random Joke"}
      </button> */}

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      {randomJoke && (
        <JokeCard
          setup={randomJoke.setup}
          punchline={randomJoke.punchline}
          onSave={() => handleSaveJoke(randomJoke)}
        />
      )}

      {/* {jokes.map((joke) => {
        const isSaved = savedJokes.some(
          (savedJoke) => savedJoke.id === joke.id
        );

        return (
          <JokeCard
            key={joke.id}
            setup={joke.setup}
            punchline={joke.punchline}
            onSave={() => handleSaveJoke(joke)}
            isSaved={isSaved}
          />
        );
      })} */}

      {/* Trego titullin vetëm nëse ka shaka të ruajtura */}
      {savedJokes.length !== 0 && <h1>Saved Jokes</h1>}

      {savedJokes.map((savedJoke) => {
        return (
          <SaveJokes
            key={savedJoke.id}
            savedJoke={savedJoke}
            handleDeleteJoke={handleDeleteJoke}
          />
        );
      })}
    </div>
  );

  // Të dhënat reale zakonisht vijnë si array
  // const jokes = [];

  // .map() përdoret për të kaluar nëpër secilin element të array-it

  // Për çdo joke (element të array-it) krijohet një JokeCard

  // "key" e ndihmon React-in të identifikojë secilin element në listë
}

export default App;
