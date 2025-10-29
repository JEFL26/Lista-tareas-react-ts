type Tarea = {
    tarea: string
    borrarTarea: () => void 
}

export const Tarea = ({tarea,borrarTarea}: Tarea) => {
    return (
        <div className="task">Tarea
            <span>{tarea}</span>
            <button onClick={borrarTarea}>Borrar</button>
        </div>
    )
}