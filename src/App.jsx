import "./App.css";
import React, { useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [task, setTask] = useState([]);
  const formSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submited", title, detail);
    const copyTask = [...task];
    copyTask.push({ title, detail });
    setTask(copyTask);

    setTitle("");
    setDetail("");
  };

  const deletebtn = (idx) => {
    let copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  };
  return (
    <div className=" lg:flex justify-between h-screen bg-black text-white">
      <form onSubmit={formSubmit} className="flex  flex-col gap-5 p-10 ">
        <h1 className="text-center font-bold text-3xl">Add Notes</h1>
        <input
          className="px-5 py-2 outline-none border-2 w-xl rounded "
          type="text"
          name=""
          id=""
          placeholder="Enter Notes Heading"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="px-5 h-40 outline-none py-2 w-xl border-2 rounded "
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
          type="text"
          name=""
          id=""
          placeholder="Enter Details "
        />
        <button className="bg-white outline-none w-xl cursor-pointer active:scale-95 text-black px-5 py-2 rounded">
          Add notes
        </button>
      </form>
      <div className="lg:w-1/2 lg:border-l-2 p-10 ">
        <h1 className="text-centerfont-bold text-3xl">Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-st gap-5 scroll-auto mt-6 h-[100%] overflow-auto">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="h-52 flex justify-between flex-col w-40 pb-2 relative rounded-xl text-black bg-cover bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSf3bUzcfjXEgpNynCGXAL2naN49al7QDepIQ&s')] px-4 py-8"
              >
                <div>
                  <h3 className="leading-tight text-xl font-bold">
                    {elem.title}
                  </h3>
                  <p className="mt-2 leading-tight font-medium text-gray-500 w-full">
                    {elem.detail}
                  </p>
                </div>
                <button
                  onClick={() => {
                    deletebtn(idx);
                  }}
                  className="w-full py-1 bg-red-600 cursor-pointer active:scale-95 text-white text-xs rounded-2xl font-bold"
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
}

export default App;
