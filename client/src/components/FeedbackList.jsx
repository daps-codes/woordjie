import { useEffect, useState } from 'react'
import { server_url } from '../js/config.js'

const request = (path, method = 'GET') => fetch(`${server_url}/admin/feedback${path}`,
    { method, headers: { 'Authorization': localStorage.getItem('token') ?? '' } })

function FeedbackList(){
    const [items, setItems] = useState([])
    const [message, setMessage] = useState('Loading...')

    useEffect(() => {
        request('')
            .then((response) => {
                if(!response.ok) throw new Error(response.status)
                return response.json()
            })
            .then((result) => { setItems(result); setMessage('') })
            .catch(() => setMessage("Couldn't load feedback."))
    }, [])

    const dismiss = async (id) => {
        const response = await request(`/${id}`, 'DELETE').catch(() => null)
        if(!response?.ok) return setMessage("Couldn't remove that.")
        setItems((list) => list.filter((item) => item.id !== id))
    }

    return (
        <section>
            <h2>Feedback ({items.length})</h2>
            <p>{message || (items.length === 0 && 'Nothing yet.')}</p>
            {items.map((item) => (
                <article className="feedback-item" key={item.id}>
                    <p><strong>{item.category}</strong>{item.rating && ` · ${item.rating}/5`} · {item.name ?? 'Guest'} · {item.created}</p>
                    <p>{item.message}</p>
                    <button type="button" onClick={() => dismiss(item.id)}>Dismiss</button>
                </article>
            ))}
        </section>
    )
}

export default FeedbackList
