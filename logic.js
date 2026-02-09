let form = document.querySelector('form');
let inputTask = document.getElementById('event');
let taskListDOM = document.querySelector('.list');

let edit = document.querySelectorAll('.edit');
let del = document.querySelectorAll('.del');

let taskList = []; // making the task list


const populate = () => {

    taskListDOM.innerHTML = '';


    taskList.forEach((task, index)=>{
        taskListDOM.innerHTML+=`
        <div class="task" id=${index}>
            <h4>${task.task}</h4>
            <div class="btn-cls">
                <button class="edit">&#9998;</button>
                <button class="del">&#128465;</button>
            </div>
        </div> 
        
        `
    })
}


form.addEventListener('submit', (e)=>{
    e.preventDefault();

    taskList.push({
        task: inputTask.value,
    });

    inputTask.value = '';
    console.log(taskList);

    populate();
})





