import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { UserProvider, useUsers } from "./userContext";

function UsersLists(){
    const users = useUsers();
    return users.map(user => (
        <p key={user.id}>
            <Link to={`/assignment2/${user.id}`}>{user.name}</Link>
        </p>
    ));
}

export default function UserPage() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(setUsers);
    }, []);

    return (
        <UserProvider users={users}>
            <h2>User List</h2>
            <UsersLists />
        </UserProvider>
    );
}