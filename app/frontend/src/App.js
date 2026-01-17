import React from "react";
import Tasks from "./Tasks";
import { Paper } from "@material-ui/core";

import Header from "./components/Header";
import HabitForm from "./components/HabitForm";
import HabitList from "./components/HabitList";
import StatsBar from "./components/StatsBar";

import "./App.css";

class App extends Tasks {

  state = {
    tasks: [],
    currentTask: ""
  };

  render() {

    const { tasks } = this.state;

    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const progress = total === 0 ? 0 : (completed / total) * 100;

    return (
      <div className="App">

        <Paper elevation={3} className="container">

          <Header />

          <StatsBar
            total={total}
            completed={completed}
            progress={progress}
          />

          <HabitForm
            value={this.state.currentTask}
            handleChange={this.handleChange}
            handleSubmit={this.handleSubmit}
          />

          <HabitList
            tasks={tasks}
            handleUpdate={this.handleUpdate}
            handleDelete={this.handleDelete}
          />

        </Paper>

      </div>
    );
  }
}

export default App;
