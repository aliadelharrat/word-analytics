import { useState } from "react";
import Warning from "./Warning";

export default function Textarea({ text, setText }) {
  const [warningText, setWarningText] = useState("");

  const handleChange = (e) => {
    let newText = e.target.value;
    if (newText.includes("<script>")) {
      setWarningText("Script tags are not allowed.");
      newText = newText.replace("<script>", "");
    } else if (newText.includes("@")) {
      setWarningText("The '@' character is not allowed.");
      newText = newText.replace("@", "");
    } else {
      setWarningText("");
    }
    setText(newText);
  };

  return (
    <div className="textarea">
      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Enter your text"
        spellCheck={false}
        autoFocus
      />
      {warningText && <Warning warningText={warningText} />}
    </div>
  );
}
