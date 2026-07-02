function addTask() {
    let taskInput = document.getElementById("taskInput");
    let task = taskInput.value;

    if (task === "") {
        alert("Please enter a task.");
        return;
    }

    let list = document.getElementById("taskList");
    let li = document.createElement("li");

    li.textContent = task + "";
    //Complete button
    let completeButton = document.createElement("button");
    completeButton.textContent = "Complete";

    completeButton.onclick = function () {
        li.style.textDecoration = "line-through";
    };

    //Delete button
    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.onclick = function () {
        li.remove();
    };

    li.appendChild(completeButton);
    li.appendChild(deleteButton);

    list.appendChild(li);

    taskInput.value = "";

}