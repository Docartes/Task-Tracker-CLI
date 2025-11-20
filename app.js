#!/usr/bin/env node

import TaskController from "./controller.js";
let command = process.argv[2]
let argument = process.argv.slice(3) 



switch(command) {
	case 'add':
		TaskController.addTask(argument[0])
		break;

	case 'list':
		TaskController.list(argument[0]);
		break;

	case 'update':
		TaskController.updateTask(argument[0], argument[1])
		break;

	case 'mark-in-progress':
		TaskController.markInProgress(argument[0]);
		break;

	case 'mark-done':
		TaskController.markDone(argument[0]);
		break;

	case 'delete':
		TaskController.deleteTask(argument[0]);
		break;
}
