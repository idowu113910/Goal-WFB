import React, { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import pen from "../assets/pen.png";
import can from "../assets/can.png";

const CompletedPage = () => {
  const [completedGoals, setCompletedGoals] = useState([]);

  const fetchCompletedGoals = async () => {
    try {
      const getCompletedGoalsApi = await fetch(
        "https://goal-w.onrender.com/api/goals/completed",
      );
      const cGoaalB = await getCompletedGoalsApi.json();
      setCompletedGoals(cGoaalB);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCompletedGoals();
  }, []);

  const compDelete = async (id) => {
    try {
      await fetch(`https://goal-w.onrender.com/api/goals/${id}/delete`, {
        method: "DELETE",
      });
      fetchCompletedGoals();
    } catch (error) {
      console.error(`Failed to delete`, error);
    }
  };

  return (
    <div
      className="
        mx-4 tablet-min:mx-8 laptop-min:mx-16 desktop:mx-[100px]
        my-6 laptop-min:my-8 desktop:my-[32px]
      "
    >
      <div className="flex flex-col tablet-min:flex-row tablet-min:items-center gap-3 tablet-min:gap-0 tablet-min:justify-between">
        <h2 className="font-montserrat font-bold text-2xl tablet-min:text-3xl laptop-min:text-[36px] text-black m-0">
          Completed
        </h2>
        <Link
          to="/newgoal"
          className="no-underline font-montserrat font-semibold text-base laptop-min:text-[20px] text-[#0585cd] cursor-pointer"
        >
          + Create New Goals
        </Link>
      </div>

      <div className="mt-6 laptop-min:mt-[40px] flex flex-col gap-6 laptop-min:gap-[60px]">
        {completedGoals.map((completedGoal) => {
          return (
            <div
              className="
                text-start
                px-5 tablet-min:px-6 laptop-min:px-[35px]
                pt-5 laptop-min:pt-[24px]
                pb-6 laptop-min:pb-[50px]
                shadow-[0_4px_4px_rgba(0,0,0,0.2)]
                flex flex-col gap-6 laptop-min:gap-[35px]
                rounded-lg
              "
              key={completedGoal._id}
            >
              <div className="flex flex-col gap-2 laptop-min:gap-[12px]">
                <h4 className="font-montserrat font-semibold text-base laptop-min:text-[20px] text-[#0585cd] m-0">
                  Congratulations 🎉
                </h4>
                <h3 className="font-montserrat font-semibold text-xl tablet-min:text-2xl laptop-min:text-[28px] text-black m-0 break-words">
                  {completedGoal.title}
                </h3>
                <p className="font-montserrat font-normal text-sm laptop-min:text-[20px] leading-snug laptop-min:leading-[24.38px] text-black/80 m-0 break-words">
                  {completedGoal.description}
                </p>
              </div>

              <div className="flex flex-col tablet-min:flex-row tablet-min:flex-wrap items-start tablet-min:items-center justify-between gap-5 tablet-min:gap-x-4 tablet-min:gap-y-5">
                <div className="w-full tablet-min:flex-1 tablet-min:min-w-[220px] tablet-min:max-w-[368px] flex flex-col items-start gap-3 laptop-min:gap-[12px]">
                  <div className="flex justify-between w-full items-start">
                    <p className="font-montserrat font-normal text-sm laptop-min:text-[16px] text-black/80 m-0">
                      Progress
                    </p>
                    <p className="font-montserrat font-normal text-sm laptop-min:text-[16px] text-black/80 m-0">
                      {completedGoal.progress}%
                    </p>
                  </div>
                  <div className="w-full bg-[#d9d9d9] h-2.5 laptop-min:h-[12px] rounded-[10px]">
                    <div
                      className="h-2.5 laptop-min:h-[12px] rounded-[10px]"
                      style={{
                        width: `${completedGoal.progress}%`,
                        backgroundColor:
                          completedGoal.progress < 50 ? "#ff0000" : "#339933",
                      }}
                    ></div>
                  </div>
                </div>

                <div className="w-full tablet-min:w-auto tablet-min:flex-shrink-0 flex gap-3 tablet-min:gap-[10px] cursor-pointer">
                  <Link
                    to={`progress/${completedGoal._id}`}
                    className="
                      no-underline flex items-center justify-center gap-2 laptop-min:gap-[10px]
                      rounded-[10px] p-3 laptop-min:p-[16px] bg-[#0585cd] cursor-pointer
                      flex-1 tablet-min:flex-none
                    "
                  >
                    <img
                      src={pen}
                      alt="Edit icon"
                      className="w-4 h-4 laptop-min:w-auto laptop-min:h-auto"
                    />
                    <p className="font-montserrat font-semibold text-sm laptop-min:text-[20px] text-white m-0">
                      Edit
                    </p>
                  </Link>
                  <button
                    onClick={() => {
                      compDelete(completedGoal._id);
                    }}
                    className="
                      no-underline flex items-center justify-center gap-2 laptop-min:gap-[10px]
                      rounded-[10px] p-3 laptop-min:p-[16px] bg-white border border-[#0585cd] cursor-pointer
                      flex-1 tablet-min:flex-none
                    "
                  >
                    <img
                      src={can}
                      alt="Delete icon"
                      className="w-4 h-4 laptop-min:w-auto laptop-min:h-auto"
                    />
                    <p className="font-montserrat font-semibold text-sm laptop-min:text-[20px] text-[#0585cd] m-0">
                      Delete
                    </p>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CompletedPage;
