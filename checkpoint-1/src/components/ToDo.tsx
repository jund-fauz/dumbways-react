import { useState } from "react";

export function ToDo({index, item}: {index: number; item: string}) {
    const [checked, setChecked] = useState(false)
    return <button onClick={() => setChecked(!checked)} key={index} style={{ textDecoration: checked ? 'line-through' : 'none', backgroundColor: checked ? 'green' : 'red', padding: '8px', borderRadius: '4px', color: 'white' }}>{item}</button>
}