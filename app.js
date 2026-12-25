document.addEventListener("DOMContentLoaded", function () {
  const navButtons = document.querySelectorAll("nav button");
  const sections = document.querySelectorAll("main section");

  navButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const target = button.dataset.target;

      sections.forEach(function (section) {
        section.classList.toggle(
          "hidden",
          section.id !== target
        );
      });
    });
  });

  const taskInput = document.getElementById("taskInput");
  const addTaskButton = document.getElementById("addTask");
  const taskList = document.getElementById("taskList");

  if (addTaskButton && taskInput && taskList) {
    addTaskButton.addEventListener("click", function () {
      const task = taskInput.value.trim();

      if (!task) return;

      const item = document.createElement("li");
      item.textContent = task;
      taskList.appendChild(item);

      taskInput.value = "";
    });
  }
});
