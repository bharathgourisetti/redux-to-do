export const TodoReducer = (state = { todosdatalist: [] }, action) => {
    // debugger;
    switch (action.type){//type is ntg but state data
        case "Add_Todo":
            debugger;
            return {todosdatalist: action.payload}//payload is ntg but states data...

        case "Remove_Todo":
            debugger;
            return {todosdatalist: action.payload}

        default:
            return state;
    }
}