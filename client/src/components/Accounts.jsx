import { useEffect, useState, useCallback } from 'react'
import { server_url } from '../js/config.js'

const request = (path, method = 'GET', body) => fetch(`${server_url}/admin/users${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', 'Authorization': localStorage.getItem('token') ?? '' },
    body: body && JSON.stringify(body)
})

function Accounts(){
    const [users, setUsers] = useState([])
    const [search, setSearch] = useState('')
    const [message, setMessage] = useState('')

    const load = useCallback(async () => {
        try{
            const response = await request(`?search=${encodeURIComponent(search)}`)
            if(!response.ok) throw new Error(response.status)
            setUsers(await response.json())
        }catch{
            setMessage("Couldn't load accounts.")
        }
    }, [search])

    useEffect(() => { load() }, [load])

    const act = async (path, method, body) => {
        setMessage('')
        const response = await request(path, method, body).catch(() => null)
        if(!response?.ok) setMessage("That didn't work. Try again.")
        load()
    }

    const remove = (user) => {
        if(window.confirm(`Permanently delete ${user.name}? This can't be undone.`)) act(`/${user.id}`, 'DELETE')
    }

    return (
        <section>
            <h2>Accounts</h2>
            <input type="search" aria-label="Search accounts" placeholder="Search username or email"
                value={search} onChange={(event) => setSearch(event.target.value)} />
            <p role="alert">{message}</p>
            <div className="table-scroll">
                <table>
                    <thead><tr><th>Username</th><th>Email</th><th>Joined</th><th>Streak</th><th>Actions</th></tr></thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td>{user.name}{user.suspended ? ' (suspended)' : ''}</td>
                                <td>{user.email}</td>
                                <td>{user.joined}</td>
                                <td>{user.streak}</td>
                                <td>{user.admin ? 'Admin' : <>
                                    <button onClick={() => act(`/${user.id}`, 'PUT', { suspended: !user.suspended })}>
                                        {user.suspended ? 'Restore' : 'Suspend'}
                                    </button>
                                    <button onClick={() => remove(user)}>Delete</button>
                                </>}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    )
}

export default Accounts
