import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const [task, setTask] = useState([]);
  const submitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...task];
    copyTask.push({ title, details });
    setTask(copyTask);
    setTitle("");
    setDetails("");
  };

  const deleteNote = (idx) => {
    const copyTask = [...task];

    copyTask.splice(idx, 1);
    setTask(copyTask);
  };

  return (
    <div className="h-screen lg:flex bg-black text-white">
      {/* Left Side */}
      <form
        onSubmit={submitHandler}
        className="lg:w-1/2 p-10 flex flex-col gap-5"
      >
        <h1 className="text-4xl font-bold">Add Notes</h1>

        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="w-full px-5 py-3 rounded border-2 border-white bg-transparent outline-none"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />

        <textarea
          placeholder="Write Details"
          className="w-full h-40 px-5 py-3 rounded border-2 border-white bg-transparent outline-none resize-none"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        ></textarea>

        <button className="w-full bg-white text-black py-3 rounded font-semibold hover:bg-amber-200">
          Add Notes
        </button>
      </form>

      {/* Right Side */}
      <div className="lg:w-1/2 border-l-2 border-white p-10">
        <h2 className="text-4xl font-bold">Recent Notes</h2>

        <div className="flex flex-wrap items-start justify-start gap-5 h-[90%] mt-6 overflow-auto">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="flex flex-col justify-between w-72 h-56 rounded-xl text-black bg-cover bg-center shadow-lg overflow-hidden px-8 py-5"
                style={{
                  backgroundImage:
                    "url('https://static.vecteezy.com/system/resources/thumbnails/066/881/911/small/a-notebook-paper-with-texture-paper-on-a-transparent-background-free-png.png')",
                }}
              >
                <div className="ml-6 overflow-hidden">
                  <h3 className="text-lg font-bold break-words line-clamp-2">
                    {elem.title}
                  </h3>

                  <p className="mt-3 text-sm text-gray-700 break-words overflow-y-auto max-h-24 pr-2">
                    {elem.details}
                  </p>
                </div>

                <button
                  onClick={() => {
                    deleteNote(idx);
                  }}
                  className="w-full bg-red-500 py-2 rounded font-bold text-white active:scale-95"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
