import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import pen from "../assets/pen.png";
import can from "../assets/can.png";

const AllGoals = () => {
  const [goals, setGoals] = useState([]);

  const fetchGoals = async () => {
    try {
      const getGoalApi = await fetch(
        "https://goal-w.onrender.com/api/goals/all"
      );

      const goaalB = await getGoalApi.json();
      console.log(goaalB);
      setGoals(goaalB);
    } catch (error) {
      console.log("I MADE A MISTAKE");
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleDelete = async (id) => {
    try {
      await fetch(` https://goal-w.onrender.com/api/goals/${id}/delete`, {
        method: "DELETE",
      });
      fetchGoals();
    } catch (error) {
      console.error(`Failed to delete`, error);
    }
  };

  // 1. Fetching All Goals from the Backend:
  //In the fetchGoals function, you use fetch("https://goal-w.onrender.com/api/goals/all") to send a GET request to your backend API endpoint.
  //When the response comes back, you convert it to JSON with await getGoalApi.json().
  //You then update your React state (setGoals(goaalB)) with the data received from the backend, which causes your component to re-render and display the goals.

  // 2. Deleting a Goal:
  //In the handleDelete function, you use fetch again, but this time with the DELETE method:
  //fetch(\https://goal-w.onrender.com/api/goals/${id}/delete`, { method: "DELETE" })`
  //This sends a DELETE request to your backend to remove a specific goal by its ID.
  //After deleting, you call fetchGoals() again to refresh the list of goals from the backend.
  //Displaying Data:

  // 3.The goals state is mapped over in your JSX to display each goal’s information on the page.
  return (
    <div className="mx-[100px] my-[32px]">
      <div className="flex items-center justify-between">
        <h2 className="font-montserrat font-bold text-[36px] text-black m-0">
          All Goals
        </h2>
        <Link
          to="/newgoal"
          className="no-underline font-montserrat font-semibold text-[20px] text-[#0585cd] cursor-pointer"
        >
          + Create New Goals
        </Link>
      </div>

      <div className="mt-[40px] flex flex-col gap-[60px]">
        {/* Completed Goal */}

        {goals.map((goal) => {
          return (
            <div className="text-start px-[35px] pt-[24px] pb-[50px] shadow-[0_4px_4px_rgba(0,0,0,0.2)] flex flex-col gap-[35px]">
              <div className="flex flex-col gap-[12px]">
                {goal.progress === 100 && (
                  <h4 className="font-montserrat font-semibold text-[20px] text-[#0585cd] m-0">
                    Congratulations 🎉
                  </h4>
                )}
                <h3 className="font-montserrat font-semibold text-[28px] text-black m-0 break-words">
                  {goal.title}
                </h3>
                <p className="font-montserrat font-normal text-[20px] leading-[24.38px] text-black/80 m-0 break-words">
                  {goal.description}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div className="w-[368px] flex flex-col items-start gap-[12px]">
                  <div className="flex justify-between w-full items-start">
                    <p className="font-montserrat font-normal text-[16px] text-black/80 m-0">
                      Progress
                    </p>
                    <p className="font-montserrat font-normal text-[16px] text-black/80 m-0">
                      {goal.progress}%
                    </p>
                  </div>
                  <div className="w-full bg-[#d9d9d9] h-[12px] rounded-[10px]">
                    <div
                      className="h-[12px] rounded-[10px]"
                      style={{
                        width: `${goal.progress}%`,
                        backgroundColor:
                          goal.progress < 50 ? "#ff0000cc" : "#339933",
                      }}
                    ></div>
                  </div>
                </div>

                <div className="w-[30%] flex justify-between cursor-pointer">
                  <Link
                    to={`/progress/${goal._id}`}
                    className="no-underline flex items-center justify-center gap-[10px] rounded-[10px] p-[16px] bg-[#0585cd] cursor-pointer"
                  >
                    <img src={pen} alt="Edit icon" />
                    <p className="font-montserrat font-semibold text-[20px] text-white m-0">
                      Edit
                    </p>
                  </Link>
                  <button
                    onClick={() => {
                      handleDelete(goal._id);
                    }}
                    className="no-underline flex items-center justify-center gap-[10px] rounded-[10px] p-[16px] bg-white border border-[#0585cd] cursor-pointer"
                  >
                    <img src={can} alt="Delete icon" />
                    <p className="font-montserrat font-semibold text-[20px] text-[#0585cd] m-0">
                      Delete
                    </p>
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* Ongoing Goal */}
      </div>
    </div>
  );
};

export default AllGoals;
