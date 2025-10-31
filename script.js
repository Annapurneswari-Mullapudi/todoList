const inputBox = document.getElementById('input-box');
const listContainer = document.getElementById('taskList');
// Function to add a new task
function addTask() {
    if(inputBox.value === '') {
        alert('You must write something!');
    }
    else{
        let li= document.createElement('li');
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement('span');
        span.innerHTML = '\u00D7'; // Unicode for multiplication sign (×)
        li.appendChild(span);
        
    }
    inputBox.value = '';
    saveData();
}

// Event delegation for checking off and deleting tasks
listContainer.addEventListener('click', function(e) {
    if(e.target.tagName === 'LI') {
        e.target.classList.toggle('checked');
        saveData();
    }
    else if(e.target.tagName === 'SPAN') {
        e.target.parentElement.remove();
        saveData();
    }
}, false);

function saveData(){
    localStorage.setItem('data', listContainer.innerHTML);
}

function showTask() {
    listContainer.innerHTML = localStorage.getItem('data');
}
showTask();