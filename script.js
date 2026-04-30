
// --------------------- empty LIst => addtodo form=============--
const addListBtn = document.getElementById("addListBtn");
const titleOutput = document.getElementById('todo-list-title');
const descripOutput = document.getElementById('todo-list-description');
const statusDisplay = document.getElementById('todo-list-status-display');
const editForm = document.getElementById('todoForm')
const form = document.getElementById('todoForm')

// ------------empty space Add buttom----------------

addListBtn.addEventListener('click', () => {
    document.getElementById('emptySection').classList.add('emptySectionDisplay')
    document.getElementById('todoFormSection').classList.remove('emptySectionDisplay')
});


// -----------------the ADDBtn in the main todo page-----------------

const newTaskAdd = document.getElementById('newTaskAdd')

newTaskAdd.addEventListener('click', () => {    
        document.getElementById('todoFormSection').classList.remove('emptySectionDisplay')
        document.getElementById('todo-list-section').classList.add('emptySectionDisplay')
        editForm.reset()
});

const formCancelBtn = document.getElementById('todo-form-cancel-btn');

//  ------------- form Cancel button==================
formCancelBtn.addEventListener('click', () => {
    document.getElementById('todoFormSection').classList.add('emptySectionDisplay')
    document.getElementById('todo-list-section').classList.remove('emptySectionDisplay')

    editForm.reset()
});





// --------creating the class(blueprint of what the todo card will contain)
let  todocardLIST = JSON.parse(localStorage.getItem('todoListStorage')) || 
[];

window.addEventListener('DOMContentLoaded', () => {
    renderTasks();
})


const displayArea = document.getElementById('todo-display-area');
const todoFormSunmit = document.getElementById('add-todo-submit-btn');

editForm.addEventListener('submit', (e) => {
    e.preventDefault()

    const newCard = {
        id: Date.now(),
        titleInput: document.getElementById('add-todo-title-input').value,
        descripInput: document.getElementById('add-todo-description-input').value,
        statusInput: document.getElementById('add-todo-status-selection').value,
    } 
    todocardLIST.push(newCard);
    saveToStorage();
    // const titleInput = document.getElementById('add-todo-title-input').value;
    // const descripInput = document.getElementById('add-todo-description-input').value;
    // const selectStatus = document.getElementById('add-todo-status-selection').value;

    const Card = createTodoCard(newCard);
    displayArea.append(Card);

    document.getElementById('todoFormSection').classList.add('emptySectionDisplay')
    document.getElementById('todo-list-section').classList.remove('emptySectionDisplay')
    editForm.reset();

});

function createTodoCard(taskObject){
    const mainContainer = document.createElement('div');
    mainContainer.className = 'todo-list-container';

    // ---------topsection-------

    const topHead = document.createElement('div');
    topHead.className = 'todo-list-heads';

    const headCheckBox = document.createElement('input');
    headCheckBox.type = 'checkbox';
    headCheckBox.className = 'listCheckbox';
    // --------------------------checkBox LOgic---------------------------
    headCheckBox.addEventListener('click', () =>{
        title.classList.toggle('completed', headCheckBox.checked);
        status.textContent = headCheckBox.checked ? 'Done' : 'Pending'
    })

    const title = document.createElement('h1');
    title.className = 'todoListTitle';
    title.textContent = taskObject.titleInput;

    const status = document.createElement('strong');
    status.className = 'todoListStatus';
    status.textContent = taskObject.statusInput;
    if (taskObject.statusInput === 'Done') {
        title.classList = 'completed';
        headCheckBox.checked = true;
        
    }

    topHead.append(headCheckBox, title, status);

    // ======== decription==============

    const decripContainer = document.createElement('div');
    decripContainer.className = 'todo-list-descrip-container';

    const descriP = document.createElement('p');
    descriP .className = 'todo-list-descrip-display'
    descriP.textContent = taskObject.descripInput;

    decripContainer.append(descriP);

    // ----------- TODO card Button--------

    const cardBtnContainer = document.createElement('div');
    cardBtnContainer.className = 'todo-list-edit-del-btns-container';

    const editButton = document.createElement('button');
    editButton.className = 'todo-list-edit-del-btns';
    editButton.textContent = 'Edit';

    editButton.onclick = () => {
        prompt('Task can not be edited');

    }


    const delButton = document.createElement('button');
    delButton.className = 'todo-list-edit-del-btns';
    delButton.textContent = 'Delete';

    delButton.onclick = () => {
        mainContainer.remove();
        todocardLIST = todocardLIST.filter(t => t.id !==taskObject.id);
        saveToStorage()
    };
    cardBtnContainer.append(editButton, delButton);




    mainContainer.append(topHead, decripContainer, cardBtnContainer);

    return mainContainer;

}

function saveToStorage() {
    localStorage.setItem('todoListStorage', JSON.stringify(todocardLIST));
}

function renderTasks() {
    displayArea.innerHTML = "";
    todocardLIST.forEach(task => {
        const card = createTodoCard(task);
        displayArea.append(card);
    })
}










// // --------------------------checkBox LOgic---------------------------
// checkBox.addEventListener('click', () => {
//     titleOutput.classList.toggle('completed', checkBox.checked);
//     statusDisplay.textContent = checkBox.checked ? 'Done' : 'Pending'
// });



// --------------- logic for delete button-------------------
// const delButton = document.getElementById('todo-list-del-btn');
// delButton.addEventListener('click', () => {
//     confirm('By deleting you wont be able to restore');
//     document.getElementById('todo-list-section').classList.add('emptySectionDisplay');
    
// });

// -------function for what to happen to the form----------
// function formLogic() {
//         const titleInput = document.getElementById('add-todo-title-input').value;
//         const descripInput = document.getElementById('add-todo-description-input').value;
//         const selectStatus = document.getElementById('add-todo-status-selection').value;
//         // creating the object====================
//         const newTask = new newList(titleInput,descripInput, selectStatus);

//         todoList.push(newTask);

//         // titleOutput.innerText = ;
//         // descripOutput.innerText = ;

//         if (selectStatus === 'Pending') {
//             statusDisplay.innerText = 'Pending';
//             statusDisplay.style.backgroundColor = '#FFEDD5'
//             checkBox.checked = false;
//         } else if (selectStatus === 'In Progress') {
//             statusDisplay.innerText = 'In Progress';
//             statusDisplay.style.backgroundColor = '#DBEAFE'
//             checkBox.checked = false;
//         } else if (selectStatus === 'Done') {
//             statusDisplay.innerText = 'Done';
//             statusDisplay.style.backgroundColor = 'rgb(27, 46, 18)'
//             checkBox.checked = true;
//             titleOutput.classList.add('completed');
//         }
//         renderCard();

// }

// form.addEventListener('submit', () => {
//     // event.preventDefault();
//     const titleInput = document.getElementById('add-todo-title-input').value;
//     const descripInput = document.getElementById('add-todo-description-input').value;
//     // const selectStatus = document.getElementById('add-todo-status-selection').value;
        
//     // ----create object-------

//     const newTask = new newList(titleInput, descripInput);

//     myTasks.push(newTask);

//     renderCard();




//     // document.getElementById('todoFormSection').classList.add('emptySectionDisplay')
//     // document.getElementById('todo-list-section').classList.remove('emptySectionDisplay')

// });





// ------------------------------ todo add new list======================









// class toDOApp {
//     constructor(todoTitle, todoDescription, todoStatus){
//         this.todoTitle = todoTitle;
//         this.todoDescription = todoDescription;
//         this.todoStatus = todoStatus;
//     }
//     todoTitle(){
//         titleInput.value = titleOutput.textContent;
//     }

// }


