import Task from "./task.js";
import TaskView from './view.js';

class TaskController {
	static addTask(taskDescription, status, cb) {
		Task.add(taskDescription, status, (err, data) => {
			if ( err ) {
				TaskView.addErrView(err);
			} else {
				TaskView.addView(data.id);
			}
		});
	}

	static updateTask(id, taskDescription, cb) {
		Task.update(id, taskDescription, (err, data) => {
			if ( err ) console.log(err);
			console.log('Update Success')
		})
	}

	static markInProgress(id, cb) {
		Task.inProgress(id, (err, data) => {
			if ( err ) console.log(err);
			console.log(`Mark In Progress Task (ID: ${id})`)
		})
	}

	static markDone(id, cb) {
		Task.done(id, (err, data) => {
			if ( err ) console.log(err);
			console.log(`Mark In Progress Task (ID: ${id})`);
		})
	}

	static deleteTask(id, cb) {
		Task.delete(id, (err, data) => {
			if (err) console.log(err);
			console.log('Delete Success')
		});
	}

	static list(arg, cb) {
		Task.find(arg, (err, data) => {
			if ( err ) {
				console.log(err)
			} else {
				console.log(data)
			}
		})
	}
}

export default TaskController;