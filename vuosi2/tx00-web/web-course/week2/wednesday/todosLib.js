{/*
    {
    "task": "Buy groceries",
    "completed": false,
    "dueDate": "2025-08-30"
}
*/}
todosArray = []
let nextId = 1;

function getAll() {
    return todosArray;
}
console.log( "Get all called:", getAll());

function findById(id) {
    const todosId = Number(id);
    const todo = todosArray.find (task => task.id === todosId);
    return todo || false;
}
console.log("Find by id:", findById(1));

function addOne(task, completed, dueDate) {
    if (!task || completed === undefined || !dueDate) {
        return false;
    }

    const newTodo = {
        id: nextId++,
        task,
        completed,
        dueDate
    };

    todosArray.push(newTodo); // Adds the new todo to the array
    return newTodo; // Returns the added todo object
}


function updateOneById(id, updatedData) {
    const todo = findById(id);
    if (todo) {
        if (updatedData.task) todo.task = updatedData.task;
        if (updatedData.completed !== undefined) todo.completed = updatedData.completed;
        if (updatedData.dueDate) todo.dueDate = updatedData.dueDate;
    }
    return todo || false;
}

function deleteOneById(id) {
    const todo = findById(id);
    if (todo) {
        const initialLength = todosArray.length;
        todosArray = todosArray.filter(todo => todo.id !== Number(id));
        return todosArray.length < initialLength;
    }
    return false;
}

if (require.main === module) {
    let result = addOne("Buy some food", false, "2025-08-29");
    console.log(result);
    result = addOne("Walk the dog", true, "2025-09-01");
    console.log(result);

    console.log("All todos:", getAll());
    console.log("Find todo by ID 1:", findById(1));
    console.log("Update todo ID 1:", updateOneById(1, { completed: true }));
    console.log("Delete todo ID 2:", deleteOneById(2));
    console.log("All todos after deletion:", getAll());
}



const ToDos = {
    getAll,
    addOne,
    findById,
    updateOneById,
    deleteOneById
};

module.exports = ToDos;