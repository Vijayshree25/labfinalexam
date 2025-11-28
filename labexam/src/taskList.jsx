import { useEffect, useState } from "react";

export default function TaskList() {
	const [data, setData] = useState([]);

	const load = () => {
		const list = JSON.parse(localStorage.getItem("emps") || "[]");
		setData(list);
	};

	useEffect(() => {
		load();
		const handler = () => load();
		window.addEventListener("tasksUpdated", handler);
		window.addEventListener("storage", handler);
		return () => {
			window.removeEventListener("tasksUpdated", handler);
			window.removeEventListener("storage", handler);
		};
	}, []);

	return (
		<div>
			<h2>All Tasks</h2>
			<table border="1" cellPadding="5">
				<thead>
					<tr>
						<th>ID</th>
						<th>Title</th>
						<th>Description</th>
					</tr>
				</thead>
				<tbody>
					{data.length === 0 ? (
						<tr><td colSpan="3">No Records</td></tr>
					) : (
						data.map((e, i) => (
							<tr key={i}>
								<td>{e.id}</td>
								<td>{e.title}</td>
								<td>{e.description}</td>
							</tr>
						))
					)}
				</tbody>
			</table>
		</div>
	);
}