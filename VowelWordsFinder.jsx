import React, { useState } from "react";

const VowelWordsFinder = () => {
  const [words, setWords] = useState(["apple", "banana", "orange", "grape", "umbrella"]);
  const [vowelWords, setVowelWords] = useState([]);

  const findVowelWords = () => {
    const vowels = ["a", "e", "i", "o", "u"];
    const filtered = words.filter(word => vowels.includes(word[0].toLowerCase()));
    setVowelWords(filtered);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Vowel Words Finder</h2>
      <p>Words: {words.join(", ")}</p>
      <button onClick={findVowelWords} style={{ marginBottom: "10px" }}>
        Find Words Starting with Vowel
      </button>
      {vowelWords.length > 0 && (
        <div>
          <strong>Vowel Words:</strong> {vowelWords.join(", ")}
        </div>
      )}
    </div>
  );
};

export default VowelWordsFinder;
