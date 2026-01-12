import {useParams} from 'react-router-dom';
import { useEffect, useState } from "react";

export default function UserDetailPage() {
    const { id } = useParams();
    const [user, setUser] = useState(null);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then(response => response.json())
            .then(setUser);
    }, [id]);

    if (!user) {
        return <div>Loading...</div>;
    }

    return (
        <>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
        </>
    );
}