import { useState } from 'react'
import { shareText } from '../js/share.js'

function ShareButton(result){
    const [status, setStatus] = useState('')

    const share = async () => {
        const text = shareText(result)
        try{
            // phones get the share sheet, everything else copies
            if(navigator.share && window.matchMedia('(pointer: coarse)').matches){
                await navigator.share({ text })
            }else{
                await navigator.clipboard.writeText(text)
                setStatus('Copied to clipboard')
            }
        }catch(error){
            if(error.name !== 'AbortError') setStatus("Couldn't share your result")
        }
    }

    return (
        <>
            <button type="button" className="button secondary" onClick={share}>Share result</button>
            <p role="status">{status}</p>
        </>
    )
}

export default ShareButton
