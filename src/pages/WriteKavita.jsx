import React, { useState } from "react";

function WriteKavita() {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newKavita = {
      id: Date.now().toString(),
      title,
      content,
      category,
      date: new Date().toLocaleDateString()
    };

    const existing = JSON.parse(localStorage.getItem("kavita")) || [];
    const updated = [...existing, newKavita];

    localStorage.setItem("kavita", JSON.stringify(updated));

    alert("Kavita added!");

    setTitle("");
    setContent("");
    setCategory("");
  };

  return (
    <div className="container">
      <form className="kavita-form" onSubmit={handleSubmit}>
 <h1 className="title">Add New Kavita</h1>
        <input
          type="text"
          placeholder="Kavita Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <br />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          <br />
          <option value="">Select Category</option>
          <option value="Love">Love</option>
          <option value="Sad">Sad</option>
          <option value="Friendship">Friendship</option>
          <option value="Motivation">Motivation</option>
          <option value="Life">Life</option>
        </select>
        <br />

        <textarea
          placeholder="Write your Kavita here"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="6"
          required
        ></textarea>
        <br />

        <button type="submit">Submit</button>

      </form>

    </div>
  );
}

export default WriteKavita;