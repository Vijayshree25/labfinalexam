
import { useState } from "react";

export default function addTask() {
	const [id, setId] = useState("");
	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");

	const add = () => {
		if (!id || !title || !description) {
			alert("Fill all fields");
			return;
		}

		const task = { id, title, description };
		const list = JSON.parse(localStorage.getItem("emps") || "[]");
		list.push(task);
		localStorage.setItem("emps", JSON.stringify(list));

		// Notify other components in this window to reload data
		window.dispatchEvent(new Event("tasksUpdated"));

		setId("");
		setTitle("");
		setDescription("");
	};

	return (
		<div>
			<h2>Add Task</h2>
			<input placeholder="ID" value={id} onChange={(e) => setId(e.target.value)} /> <br />
			<input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} /> <br />
			<input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} /> <br />
			<button onClick={add}>Add</button>
		</div>
	);
}