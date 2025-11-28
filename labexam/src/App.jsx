import AddTask from "./addTask";
import TaskList from "./taskList";


export default function App() {
	return (
		<div className="p-6 space-y-6">
			<h1 className="text-2xl font-bold">Task Management System</h1>
			<AddTask />
			<TaskList />
		</div>
	);
}