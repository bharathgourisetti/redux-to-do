export const AddTodoAction = (enteredTodoVal) => (dispatch, getState) => {
    debugger;
    //get state method gets the complete states, in that we are only taking Todo state
    const { Todo_State: { todosdatalist } } = getState();

    //below find method checks the entered todo value is already exists or not in the state...
    const checkEnteredTodoAlreadyExists = todosdatalist.find(eachitem => eachitem.todo === enteredTodoVal);

    if (!checkEnteredTodoAlreadyExists && enteredTodoVal !== "") {
        let todoItemToAdd = {
            id: enteredTodoVal,
            todo: enteredTodoVal
        }

        dispatch({
            type: "Add_Todo",//method name
            payload: [todoItemToAdd, ...todosdatalist]//payload is ntg but states data...
        })
    }
}

export const RemoveTodoAction = (selectedTodoItem) => (dispatch, getState) => {
    debugger;
    //get state method gets the complete states, in that we are only taking Todo state
    const { Todo_State: { todosdatalist } } = getState();

    dispatch({
        type: "Remove_Todo",//method name
        payload: todosdatalist.filter((eachtodo)=> eachtodo.id !== selectedTodoItem.id)//payload is ntg but states data...
    });
}

export const EditTodoAction = (selectedTodoItem) => (dispatch, getState) => {
    debugger;
    //get state method gets the complete states, in that we are only taking Todo state
    const { Todo_State: { todosdatalist } } = getState();

    dispatch({
        type: "Edit_Todo",//method name
        payload: todosdatalist.map((eachtodo)=> {
            debugger;
            if(eachtodo.id === selectedTodoItem.id){
                eachtodo.todo = selectedTodoItem.todo;
            }
        })//payload is ntg but states data...
    });
}