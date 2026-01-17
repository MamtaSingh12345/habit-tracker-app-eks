import React from "react";
import { TextField, Button } from "@material-ui/core";

const HabitForm = ({ value, handleChange, handleSubmit }) => {

  return (
    <form className="habit_form" onSubmit={handleSubmit}>

      <TextField
        variant="outlined"
        size="small"
        fullWidth
        value={value}
        required
        onChange={handleChange}
        placeholder="Add habit (ex: 💪 Workout, 📚 Reading)"
      />

      <Button
        type="submit"
        variant="contained"
        className="add_btn"
      >
        Add Habit
      </Button>

    </form>
  );
};

export default HabitForm;
