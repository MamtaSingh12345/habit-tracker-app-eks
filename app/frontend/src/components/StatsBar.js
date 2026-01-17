import React from "react";
import { LinearProgress } from "@material-ui/core";

const StatsBar = ({ total, completed, progress }) => {

  return (
    <div className="stats_section">

      <div className="stats_container">

        <div className="stats_box total_box">
          <h3>Total Habits</h3>
          <p>{total}</p>
        </div>

        <div className="stats_box completed_box">
          <h3>Completed</h3>
          <p>{completed}</p>
        </div>

        <div className="stats_box pending_box">
          <h3>Pending</h3>
          <p>{total - completed}</p>
        </div>

      </div>

      <div className="progress_container">
        <span>Daily Progress: {Math.round(progress)}%</span>

        <LinearProgress
          variant="determinate"
          value={progress}
          className="progress_bar"
        />
      </div>

    </div>
  );
};

export default StatsBar;
