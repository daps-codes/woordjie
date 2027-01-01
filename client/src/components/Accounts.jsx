import { useEffect, useState, useCallback } from 'react'
import ConfirmModal from './ConfirmModal.jsx'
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
    const [deleting, setDeleting] = useState(null)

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
                                    <button onClick={() => setDeleting(user)}>Delete</button>
                                </>}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {deleting && <ConfirmModal title="Delete account?" confirmLabel="Delete"
                message={`${deleting.name} (${deleting.email}) and all their results will be removed. This can't be undone.`}
                onCancel={() => setDeleting(null)}
                onConfirm={() => { act(`/${deleting.id}`, 'DELETE'); setDeleting(null) }} />}
        </section>
    )
}

export default Accounts
