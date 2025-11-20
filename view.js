class TaskView {
	static addView(id) {
		console.log(`Task added successfully (ID: ${id})`);
	}

	static addErrView(err) {
		console.log(err);
	} 
}

export default TaskView;