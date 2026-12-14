const defaultTasks = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

function loadTasks() {
	const savedTasks = localStorage.getItem("items");

	if (savedTasks !== null) {
		return JSON.parse(savedTasks);
	}

	return defaultTasks;
}

function createItem(item) {
	const template = document.querySelector("#to-do__item-template");
	const clone = template.content.querySelector(".to-do__item").cloneNode(true);
	const textElement = clone.querySelector(".to-do__item-text");
	const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
	const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
	const editButton = clone.querySelector(".to-do__item-button_type_edit");

	textElement.textContent = item;

	deleteButton.addEventListener("click", () => {
		clone.remove();
		saveCurrentTasks();
	});

	duplicateButton.addEventListener("click", () => {
		const duplicatedItem = createItem(textElement.textContent);
		listElement.prepend(duplicatedItem);
		saveCurrentTasks();
	});

	editButton.addEventListener("click", () => {
		textElement.setAttribute("contenteditable", "true");
		textElement.focus();
	});

	textElement.addEventListener("blur", () => {
		textElement.setAttribute("contenteditable", "false");
		saveCurrentTasks();
	});

	return clone;
}

function getTasksFromDOM() {
	const itemTextElements = listElement.querySelectorAll(".to-do__item-text");
	const tasks = [];

	itemTextElements.forEach((itemTextElement) => {
		tasks.push(itemTextElement.textContent);
	});

	return tasks;
}

function saveTasks(tasks) {
	localStorage.setItem("items", JSON.stringify(tasks));
}

function saveCurrentTasks() {
	items = getTasksFromDOM();
	saveTasks(items);
}

let items = loadTasks();

formElement.addEventListener("submit", (event) => {
	event.preventDefault();

	const item = inputElement.value.trim();

	if (item === "") {
		return;
	}

	const itemElement = createItem(item);
	listElement.prepend(itemElement);
	saveCurrentTasks();
	inputElement.value = "";
});

items.forEach((item) => {
	const itemElement = createItem(item);
	listElement.append(itemElement);
});
