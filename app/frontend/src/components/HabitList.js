import React from "react";
import HabitCard from "./HabitCard";

const HabitList = ({ tasks, handleUpdate, handleDelete }) => {

  if (tasks.length === 0) {
    return (
      <div className="empty_state">
        🎯 Start building healthy habits today!
      </div>
    );
  }

  return (
    <div className="habit_grid">

      {tasks.map(task => (
        <HabitCard
          key={task._id}
          task={task}
          handleUpdate={handleUpdate}
          handleDelete={handleDelete}
        />
      ))}

    </div>
  );
};

export default HabitList;
