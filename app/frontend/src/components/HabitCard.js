import React from "react";
import { Paper, Checkbox, Button } from "@material-ui/core";

const HabitCard = ({ task, handleUpdate, handleDelete }) => {

  return (
    <Paper elevation={2} className="habit_card">

      <div className="habit_card_top">

        <Checkbox
          checked={task.completed}
          onClick={() => handleUpdate(task._id)}
        />

        <span className={task.completed ? "habit_text done" : "habit_text"}>
          {task.task}
        </span>

      </div>

      <div className="habit_card_bottom">

        <span
          className={
            task.completed ? "status_done" : "status_pending"
          }
        >
          {task.completed ? "Completed" : "Pending"}
        </span>

        <Button
          size="small"
          onClick={() => handleDelete(task._id)}
        >
          Remove
        </Button>

      </div>

    </Paper>
  );
};

export default HabitCard;
