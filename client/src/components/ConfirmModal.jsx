import { useEffect, useRef } from 'react'

// A native dialog, so focus trapping and the Escape key work for free
function ConfirmModal({ title, message, confirmLabel, onConfirm, onCancel }){
    const ref = useRef(null)
    useEffect(() => {
        if(!ref.current.open) ref.current.showModal()
    }, [])

    return (
        <dialog ref={ref} className="modal" aria-labelledby="modal-title" onCancel={onCancel}>
            <h2 id="modal-title">{title}</h2>
            <p>{message}</p>
            <div className="modal-actions">
                <button type="button" className="button secondary" onClick={onCancel} autoFocus>Cancel</button>
                <button type="button" className="button danger" onClick={onConfirm}>{confirmLabel}</button>
            </div>
        </dialog>
    )
}

export default ConfirmModal
