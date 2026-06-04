import { useState } from "react";

function JokeCard({ setup, punchline, onSave, isSaved }) {
  // useState e cila na ndihmon me rujt vlerene evariables mrena komponentes

  const [likes, setLikes] = useState(0);

  const [showPunchline, setShowPunchline] = useState(false);

  const handleLike = () => {
    setLikes(likes + 1);
  };

  const handleClick = () => {
    alert("clicked");
  };

  const handleTogglePunchline = () => {
    setShowPunchline(!showPunchline);
  };

  return (
    <div className="joke-card">
      <h2>{setup}</h2>

      {showPunchline ? <p>{punchline}</p> : null}

      <button onClick={handleClick}>Like</button>
      <button onClick={handleLike}>Like</button>

      <button onClick={handleTogglePunchline}>
        {showPunchline ? "Hide punchline" : "Show punchline"}
      </button>

      <button disabled={isSaved} onClick={onSave}>
        {isSaved ? "Saved Joke" : "Save Joke"}
      </button>

      <p>Likes: {likes}</p>
    </div>
  );
}

export default JokeCard;
