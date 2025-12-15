import { createContext, useContext, useReducer } from "react";

const UserContext = createContext();

const userReducer = (state, action) => {
  switch (action.type) {
    case "SET_USER":
      return action.payload;

    case "LOGOUT":
      return null;

    default:
      return state;
  }
};

export const UserContextProvider = ({ children }) => {
  const [user, dispatch] = useReducer(userReducer, null);

  return (
    <UserContext.Provider value={{ user, dispatch }}>
      {children}
    </UserContext.Provider>
  );
};

// return only user
export const useUserValue = () => {
  const { user } = useContext(UserContext);
  return user;
};

// return only dispatch
export const useUserDispatch = () => {
  const { dispatch } = useContext(UserContext);
  return dispatch;
};
