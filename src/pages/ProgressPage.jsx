// pages/ProgressPage.js
import React, { useState } from "react";
import ladda from "../assets/amico.png";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";

const ProgressPage = () => {
  const { id } = useParams();
  const [goal, setGoal] = useState({});
  const [newProgress, setNewProgress] = useState("");

  const navigate = useNavigate();

  const fetchThatParticularGoalById = async () => {
    try {
      const fetchEachGoal = await fetch(
        `https://goal-w.onrender.com/api/goals/${id}`,
      );

      if (fetchEachGoal.ok) {
        const fetchedGoal = await fetchEachGoal.json();
        setGoal(fetchedGoal);
        setNewProgress(fetchedGoal.progress);
      } else {
        console.error("Goal not found");
      }
    } catch (error) {
      console.error("Error fetching goal", error);
    }
  };

  useEffect(() => {
    fetchThatParticularGoalById();
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const patchedGoal = await fetch(
        `https://goal-w.onrender.com/api/goals/${id}/progress`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ progress: Number(newProgress) }),
        },
      );

      if (patchedGoal.ok) {
        navigate("/allgoals");
      } else {
        console.error("failed to update progress");
      }
    } catch (error) {
      console.error("Error updating progress", error);
    }
  };

  return (
    <div
      className="
        newgoal flex flex-col tablet-min:flex-row items-center tablet-min:items-start
        gap-6 laptop-min:gap-10 desktop:gap-[52px]
        mx-4 tablet-min:mx-8 laptop-min:mx-16 desktop:mx-[100px]
        my-8 laptop-min:my-10 desktop:my-[48px]
      "
    >
      <form
        onSubmit={handleSubmit}
        className="new-forms text-left w-full tablet-min:max-w-[500px] laptop-min:max-w-none laptop-min:w-[656px]"
      >
        <h2 className="font-bold text-2xl tablet-min:text-3xl laptop-min:text-4xl text-black m-0">
          Progress
        </h2>

        <div className="uper-form mt-4 laptop-min:mt-6">
          <div className="goal-t mb-3 laptop-min:mb-4">
            <h4 className="text-sm laptop-min:text-base font-normal text-black/70">
              Goal Title
            </h4>
            <p className="text-sm laptop-min:text-base font-semibold text-black">
              {goal.title}
            </p>
          </div>

          <div className="goal-d">
            <h4 className="text-sm laptop-min:text-base font-normal text-black/70">
              Goal Description
            </h4>
            <p className="text-sm laptop-min:text-base font-normal text-black leading-snug laptop-min:leading-[19.5px]">
              {goal.description}
            </p>
          </div>
        </div>

        <div
          className="
            lower-form flex flex-col items-start w-full
            gap-8 tablet-min:gap-10 laptop-min:gap-[66px]
            bg-[#0585cd29] rounded-xl
            p-6 tablet-min:p-8 laptop-min:p-[60px_50px]
            mt-6
          "
        >
          <input
            type="number"
            placeholder="Goal Progress"
            className="
              w-full tablet-min:w-[329px]
              px-[10px] py-3 laptop-min:py-[15px]
              rounded-[5px] border border-[#0585cd] bg-[#0585cd05]
              placeholder:text-black/70 text-sm laptop-min:text-base
            "
            value={newProgress}
            onChange={(event) => {
              const num = Number(event.target.value);
              if (num < 0) {
                setNewProgress(0);
              } else if (num > 100) {
                setNewProgress(100);
              } else {
                setNewProgress(num);
              }
            }}
            min="0"
            max="100"
            required
          />

          <div className="progress w-full tablet-min:w-[368px] flex flex-col items-start gap-3">
            <div className="progress-text flex items-center justify-between w-full">
              <p className="m-0 text-sm laptop-min:text-base font-normal text-black/80">
                Progress
              </p>
              <p className="m-0 text-sm laptop-min:text-base font-normal text-black/80">
                {newProgress}%
              </p>
            </div>
            <div className="loader-con bg-[#d9d9d9] w-full h-2.5 laptop-min:h-3 rounded-[10px]">
              <div
                className="loader-bar h-2.5 laptop-min:h-3 rounded-[10px] bg-[#0585cd] transition-all duration-300"
                style={{ width: `${newProgress}%` }}
              ></div>
            </div>
          </div>

          <button
            type="submit"
            className="
              w-full tablet-min:w-auto
              bg-[#0585cd] hover:bg-[#0470ad] transition-colors
              px-4 py-3 laptop-min:py-4
              rounded-[10px] text-white font-semibold
              text-base laptop-min:text-xl cursor-pointer
            "
          >
            Update Progress
          </button>
        </div>
      </form>

      <span className="hidden tablet-min:block tablet-min:w-[200px] laptop-min:w-[280px] desktop:w-auto flex-shrink-0">
        <img src={ladda} alt="" className="w-full h-auto object-contain" />
      </span>
    </div>
  );
};

export default ProgressPage;
