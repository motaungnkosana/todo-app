import axios from "axios";

//Base URL
const API_URL = import.meta.env.VITE_API_URL;

//Get all Tasks
const getAllTasks = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

//Get a task by ID
const getTaskById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
}

// Create a new task
const createTask = async (task) => {
    const response = await axios.post(API_URL, task);
    return response.data;
};

//Update Task
const updateTask = async (id, task) => {
    const response = await axios.put(`${API_URL}/${id}`,task);
    return response.data;
};

//Delete task
const deleteTask = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};

const taskService = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};

export default taskService;