export const SET_USER_INFO = "SET_USER_INFO";

export const setUserInfo = (username, status) => ({
    type: SET_USER_INFO,
    payload: {username, status},
}); 