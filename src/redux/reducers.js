import { SET_USER_INFO } from "./actions";

const initialState= {
    user:{
        username: "Kristina",
        status: "offline",
    }
}

const userReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_USER_INFO:
            return {
                ...state, 
                user: {
                    username: action.payload.username,
                    status: action.payload.status,
                },
            };
            default: 
            return state;
    }
}

export default userReducer;