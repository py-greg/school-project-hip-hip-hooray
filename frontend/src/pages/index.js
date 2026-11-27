import logo from "../logo.svg";
import { useRef, useState } from "react";

function Home() {
  const [fileName, setFileName] = useState("No file chosen");
  const inputRef = useRef(null);

  function handleChange(event) {
    const file = event.target.files?.[0];
    setFileName(file ? file.name : "No file chosen");
  }

  function handleClear() {
    setFileName("No file chosen");
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  return (
    <header className="Top-header">
      <img src={logo} className="App-logo" alt="logo" />

      <br></br>
      <h1>Upload File:</h1>
      <div className="upload-row">
        <label htmlFor="file" className="upload-btn">
          Choose file
        </label>

        <span className="upload-filename">{fileName}</span>
        {fileName !== "No file chosen" && (
          <button type="button" className="clear-btn" onClick={handleClear}>
            Remove
          </button>
        )}

        <input
          type="file"
          id="file"
          name="file"
          className="upload-input"
          onChange={handleChange}
        />
      </div>
      <br></br>
      <a href="/downloaded" className="upload-btn"> Upload </a>
    </header>
  );
}

export default Home;
