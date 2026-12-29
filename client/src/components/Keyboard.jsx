const layout = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM']

function Keyboard({ states, onKey }){
    const key = (value, label = value, name = value) => (
        <button key={value} type="button" aria-label={name}
            className={`key ${value.length > 1 ? 'wide' : ''} ${states[value] ?? ''}`}
            onMouseDown={(event) => event.preventDefault()} // keeps focus off the key
            onClick={() => onKey(value)}>
            {label}
        </button>
    )

    return (
        <div className="keyboard">
            {layout.map((letters, i) => (
                <div className="key-row" key={letters}>
                    {i === 2 && key('Enter')}
                    {[...letters].map((letter) => key(letter))}
                    {i === 2 && key('Backspace', '⌫')}
                </div>
            ))}
        </div>
    )
}

export default Keyboard
