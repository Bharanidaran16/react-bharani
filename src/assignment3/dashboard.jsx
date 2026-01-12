import { useState, useMemo, useCallback } from "react";
import { useUsers } from "./useUsers";

export default function Dashboard() {
    const { users, loading } = useUsers();
    const [search, setSearch] = useState("");

    const filteredUsers = useMemo(() => {
        return users.filter(user =>
            user.name.toLowerCase().includes(search.toLowerCase())
        );
    }, [users, search]);

    const selectUser = useCallback( user => {
        alert(`Selected User: ${user.name} (${user.email})`);
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <>
            <h2>User Dashboard</h2>
            <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={e => setSearch(e.target.value)}
            />
                {filteredUsers.map(user => (
                    <div key={user.id}>
                        {user.name}
                        <button onClick={() => selectUser(user)}>Select User</button>
                    </div>
                ))}
        </>
    );
}