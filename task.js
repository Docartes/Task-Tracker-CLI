import fs from "fs";

class Task {
	constructor(id, taskDescription, status) {
		this.id = id;
		this.taskDescription = taskDescription;
		this.status = status;
		this.createdAt = new Date();
		this.updatedAt = new Date(); 
	}

	static findAll(cb) {
		fs.readFile('./task.json', 'utf-8', (err, data) => {
			if (err) {
				cb(err);
			} else {
				cb(err, JSON.parse(data))
			}
		});
	}

	static find(arg = '', cb) {
		fs.readFile('./task.json', 'utf-8', (err, data) => {
			if ( err ) console.log(err);
			if (arg == '') {
				cb(err, JSON.parse(data))
			} else {
				const newData = JSON.parse(data)

				cb(err, newData.filter(d => d.status == arg));
			}
		})
	}


	static add(taskDescription, status, cb) {
		this.findAll((err, data) => {
			if ( err ) {
				console.log(err)
				throw err;
			} else {
				const newId = data.length > 0 ? Math.max(...data.map(t => t.id)) + 1 : 1
				const newStatus = 'todo'
				const task = new Task(newId, taskDescription, newStatus);
				let newData = data;
				newData.push(task);

				fs.writeFile("./task.json", JSON.stringify(newData, null, 2), (err) => {
					if ( err ) {
						console.log(err)
						throw err;
					} else {
						cb(err, task)
					}
				})
			}
		});
	}


	static update(id, taskDescription, cb) {
		this.findAll((err, data) => {
			if (err) {
				console.log(err);
			} else {
				fs.readFile('./task.json', 'utf-8', (err, data) => {
					if ( err ) console.log(err);
					const newData = JSON.parse(data)

					for ( let d of newData ) {
						if ( d.id == parseInt(id) ) {
							d.taskDescription = taskDescription
							d.updatedAt = new Date();
						}
					}

					fs.writeFile('./task.json', JSON.stringify(newData, null, 2), (err, data) => {
						if (err) {
							console.log(err);
						} else {
							cb(err, data)
						}
					})
				})
			}
		})
	}


	static delete (id, cb) {
		this.findAll((err, data) => {
			if ( err ) {
				console.log(err);
			} else {
				fs.readFile('./task.json', 'utf-8', (err, data) => {
					if ( err ) console.log(err);
					const newData = JSON.parse(data);

					for ( let d of newData ) {
						if ( d.id == parseInt(id) ) {
							// delete d.id;
							// delete d.taskDescription;
							// delete d.status;
							// delete d.createdAt;
							// delete d.updatedAt;
							newData.splice(parseInt(id) - 1)
						}
					}

					fs.writeFile('./task.json', JSON.stringify(newData, null, 2), (err, data) => {
						if ( err ) {
							console.log(err);
						} else {
							cb(err, data);
						}
					})
				})
			}
		})
	}


	static inProgress(id, cb) {
		this.findAll((err, data) => {
			if ( err ) console.log(err);
			fs.readFile('./task.json', 'utf-8', (err, data) => {
				if ( err ) console.log(err);
				const newData = JSON.parse(data)

				for ( let d of newData ) {
					if ( d.id == parseInt(id) ) {
						d.status = 'in-progress'
						d.updatedAt = new Date();
					}
				}

				fs.writeFile('./task.json', JSON.stringify(newData, null, 2), (err, data) => {
					if (err) {
						console.log(err);
					} else {
						cb(err, data)
					}
				})
			})
		});
	}

	static done(id, cb) {
		this.findAll((err, data) => {
			if ( err ) console.log(err);
			fs.readFile('./task.json', 'utf-8', (err, data) => {
				if ( err ) console.log(err);
				const newData = JSON.parse(data)

				for ( let d of newData ) {
					if ( d.id == parseInt(id) ) {
						d.status = 'done'
						d.updatedAt = new Date();
					}
				}

				fs.writeFile('./task.json', JSON.stringify(newData, null, 2), (err, data) => {
					if (err) {
						console.log(err);
					} else {
						cb(err, data)
					}
				})
			})
		});
	}
}

export default Task;