import { createContext, useContext } from 'react';

const UserContext = createContext([]);

export const UserProvider = ({ users, children }) => {
    return (
        <UserContext.Provider value={users}>
            {children}
        </UserContext.Provider>
    );
};

export const useUsers = () => {
    return useContext(UserContext);
};