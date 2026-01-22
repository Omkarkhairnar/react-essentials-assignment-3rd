import {createContext , useContext , useReducer} from 'react';


const initialState = {
    task: [
        {
             id:1,
             title:'Master useReduser',
             description:"Understand how to use React Context for state management",
                completed:false,
                priority:"medium",
                createdAt:new Date().toISOString()
        
            }
    ],
    filter:'all',
    searchTerm:'',
    isLoading:false,
    history:[]
    };
    // Action type =sueing constant prevents type 

    export const ACTION = {
        ADD-TaskProvider:'ADD_TASK',
        DELETE_TASK:'DELETE_TASK',
        TOGGLE_TASK:'TOGGLE_TASK',
        EDIT_TASK:'EDIT_TASK',
        SET_FILTER:'SET_FILTER',
        SET_SEARCH:'SET_SEARCH',
        UNDO_ACTION:'UNDO_ACTION',
        SET_LOADING:'SET_LOADING',
    };

    const taskReduser = (state, action) => {

        // always save current stae to history befor making change 
        const saveToHistory = (currentStae) => ({
            ...currentState,
            history:[currentState,...currentState.history.slice(0,9)],
        });

        switch(action.type){
            case ACTION.ADD_TASK:
                const newTask = {
                    id: Date.now(),
                    title:action.payload.title,
                    description:action.payload.description,
                    completed:false,
                    priority:action.payload.priority, || "medium",
                    createdAt:new Date().toISOString(),
                };
                return saveToHistory({
                    ...state,
                    task:[...state.task, newTask],
                });
            
            }
    
    }


// srep1: create the context 
const Taskcontext = createcontext();

//step2 : custom hook for easier usage
export const useTaskContext =() => {
    const context = useContext(TaskContext);
    if(!context){
        throw new Error('useTaskeContext must be use within TaskProvider');
    }
    return context;

    }
    export const TaskProvider =({children})=> {
        const value = {

        };

        return (
            <TaskContext.Provider value={value}>    
                {children}
            </TaskContext.Provider>
        );
};

