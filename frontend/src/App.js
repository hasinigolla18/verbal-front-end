import axios from "axios";
import { useState } from "react";

function App() {

  const [name, setName] = useState("");
  const [mood, setMood] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {

    try {

      // create profile object
      const profile = {
        name: name,
        mood: mood
      };

      // call LOCAL backend (IMPORTANT FIX)
      const response = await axios.post(
        "http://localhost:5000/save-profile",
        profile
      );

      // show success message
      setMessage("✅ User saved successfully!");

      console.log(response.data);

    } catch (error) {

      console.error(error);

      setMessage("❌ Error saving user");

    }

  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>

      <h1>🌸 Soul Sync</h1>

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Enter mood"
        value={mood}
        onChange={(e) => setMood(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Save
      </button>

      <p>{message}</p>

    </div>
  );

}

export default App;
