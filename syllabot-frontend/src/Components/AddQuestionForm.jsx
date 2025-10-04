import { useState } from "react";

const AddQuestionForm = ({ onAdd, currentCount }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    onAdd(text); 
    setText("");
  };

  if (currentCount >= 6) {
    return <p className="text-red-500">You can only add up to 6 questions.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 mt-3">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={`Enter question ${currentCount + 1}`}
        className="border rounded p-2 m-2 w-[30vw]"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-3 py-1 rounded"
      >
        Add
      </button>
    </form>
  );
};

export default AddQuestionForm;
