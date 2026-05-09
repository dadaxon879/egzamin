import { useEffect, useState } from "react";
import "./App.css";
function App() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const limit = 10;
    useEffect(() => {
        fetch("https://dummyjson.com/users?limit=1000")
            .then((res) => res.json())
            .then((data) => {
                setUsers(data.users);
                setLoading(false);
            });
    }, []);
    const totalPages = Math.ceil(users.length / limit);
    const start = (page - 1) * limit;
    const end = start + limit;
    const currentUsers = users.slice(start, end);
    const maxButtons = 3;

    let startPage = Math.max(1, page - 1);
    let endPage = startPage + maxButtons - 1;

    if (endPage > totalPages) {
        endPage = totalPages;
        startPage = Math.max(1, endPage - maxButtons + 1);
    }

    const pages = [];
    for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
    }
    if (loading) {
        return <h1 className='loading'>Loading...</h1>;
    }
    return (
        <div className='container'>
            {" "}
            <h1>All Users</h1>{" "}
            <div className='tableWrapper'>
                {" "}
                <table>
                    {" "}
                    <thead>
                        {" "}
                        <tr>
                            {" "}
                            <th>ID</th> <th>Full Name</th> <th>Email</th>{" "}
                            <th>Phone</th> <th>Age</th> <th>City</th>{" "}
                        </tr>{" "}
                    </thead>{" "}
                    <tbody>
                        {" "}
                        {currentUsers.map((user) => (
                            <tr key={user.id}>
                                {" "}
                                <td>{user.id}</td>{" "}
                                <td>
                                    {user.firstName} {user.lastName}
                                </td>{" "}
                                <td>{user.email}</td> <td>{user.phone}</td>{" "}
                                <td>{user.age}</td>{" "}
                                <td>{user.address.city}</td>{" "}
                            </tr>
                        ))}{" "}
                    </tbody>{" "}
                </table>{" "}
            </div>{" "}
            <div className='pagination'>
                <button disabled={page === 1} onClick={() => setPage(page - 1)}>
                    Prev
                </button>

                {pages.map((p) => (
                    <button
                        key={p}
                        className={page === p ? "active" : ""}
                        onClick={() => setPage(p)}
                    >
                        {p}
                    </button>
                ))}

                <button
                    disabled={page === totalPages}
                    onClick={() => setPage(page + 1)}
                >
                    Next
                </button>
            </div>
        </div>
    );
}
export default App;
