import { Component } from "react";
import {
    addTask,
    getTasks,
    updateTask,
    deleteTask,
} from "./services/taskServices";

class Tasks extends Component {
    _isMounted = false;

    state = {
        tasks: [],
        currentTask: "",
    };

    async componentDidMount() {
        this._isMounted = true;

        try {
        const response = await getTasks();

        const data = response.data;

        // Force array only
        if (Array.isArray(data)) {
        this.setState({ tasks: data });
        } else {
        console.error("API did not return array:", data);
        this.setState({ tasks: [] });
        }

        } catch (error) {
        console.error("Fetch error:", error);
        this.setState({ tasks: [] });
        }
    }



    componentWillUnmount() {
        this._isMounted = false;
    }

    handleChange = ({ currentTarget: input }) => {
        this.setState({ currentTask: input.value });
    };

    handleSubmit = async (e) => {
        e.preventDefault();
        const originalTasks = this.state.tasks;
        try {
            const { data } = await addTask({ task: this.state.currentTask });
            if (this._isMounted) {
                this.setState({ tasks: [...originalTasks, data], currentTask: "" });
            }
        } catch (error) {
            console.error("Failed to add task:", error);
        }
    };

    handleUpdate = async (taskId) => {
        const originalTasks = this.state.tasks;
        try {
            const tasks = [...originalTasks];
            const index = tasks.findIndex((task) => task._id === taskId);
            if (index === -1) return;

            tasks[index] = { ...tasks[index], completed: !tasks[index].completed };
            if (this._isMounted) this.setState({ tasks });

            await updateTask(taskId, { completed: tasks[index].completed });
        } catch (error) {
            if (this._isMounted) this.setState({ tasks: originalTasks });
            console.error("Failed to update task:", error);
        }
    };

    handleDelete = async (taskId) => {
        const originalTasks = this.state.tasks;
        try {
            const tasks = originalTasks.filter((task) => task._id !== taskId);
            if (this._isMounted) this.setState({ tasks });
            await deleteTask(taskId);
        } catch (error) {
            if (this._isMounted) this.setState({ tasks: originalTasks });
            console.error("Failed to delete task:", error);
        }
    };
}

export default Tasks;
