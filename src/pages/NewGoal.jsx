import React, { useState } from "react";
import ladda from "../assets/amico.png";
import { useNavigate } from "react-router-dom";

const NewGoal = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [progress, setProgress] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const newGoal = { title, description, progress: Number(progress) };

    try {
      const postNewGoal = await fetch("https://goal-w.onrender.com/api/goals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newGoal),
      });

      if (postNewGoal.ok) {
        navigate("/allgoals");
      } else {
        console.error("Failed to post goal");
      }
    } catch (error) {
      console.error("Error creating goal", error);
    }
  };

  return (
    <div
      className="flex flex-col laptop-min:flex-row items-center laptop-min:items-start
      gap-8 tablet-min:gap-10 laptop-min:gap-[20px]
      px-4 tablet-min:px-10 laptop-min:px-16 desktop:px-[100px]
      py-8 tablet-min:py-10 laptop-min:py-[48px]"
    >
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-start w-full laptop-min:w-[656px]
        bg-[#0585cd29] p-6 tablet-min:p-10 laptop-min:p-[60px_50px]
        gap-6 tablet-min:gap-10 laptop-min:gap-[66px]
        rounded-[8px] laptop-min:rounded-none"
      >
        <input
          type="text"
          placeholder="Goal Title"
          className="w-full laptop-min:w-[329px] p-[15px_10px] rounded-[5px] border border-[#0585cd] bg-[#0585cd05] placeholder:font-montserrat placeholder:font-normal placeholder:text-[15px] tablet-min:placeholder:text-[16px] placeholder:text-black/70"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
          }}
          required
        />
        <textarea
          rows="10"
          placeholder="Goal Description"
          className="w-full laptop-min:w-[556px] p-[15px_10px] rounded-[5px] border border-[#0585cd] bg-[#0585cd05] placeholder:font-montserrat placeholder:font-normal placeholder:text-[15px] tablet-min:placeholder:text-[16px] placeholder:text-black/70"
          value={description}
          onChange={(event) => {
            setDescription(event.target.value);
          }}
          required
        />
        <input
          type="number"
          placeholder="Goal Progress"
          className="w-full laptop-min:w-[329px] p-[15px_10px] rounded-[5px] border border-[#0585cd] bg-[#0585cd05] placeholder:font-montserrat placeholder:font-normal placeholder:text-[15px] tablet-min:placeholder:text-[16px] placeholder:text-black/70"
          value={progress}
          onChange={(event) => {
            const num = Number(event.target.value);
            if (num < 0) {
              setProgress(0);
            } else if (num > 100) {
              setProgress(100);
            } else {
              setProgress(num);
            }
          }}
          min="0"
          max="100"
          required
        />
        <button
          type="submit"
          className="w-full laptop-min:w-auto bg-[#0585cd] p-[14px] tablet-min:p-[16px] rounded-[10px] font-montserrat font-semibold text-[17px] tablet-min:text-[20px] text-white cursor-pointer hover:bg-[#046ba8] transition-colors"
        >
          Create Goal
        </button>
      </form>

      <span className="w-full max-w-[280px] tablet-min:max-w-[360px] laptop-min:max-w-none laptop-min:flex-1">
        <img src={ladda} alt="Illustration" className="w-full h-auto" />
      </span>
    </div>
  );
};

export default NewGoal;
