function GenericCrudPanel({ title, description, children }) {
    return (
        <div className="module-card">
            <h2>{title}</h2>
            {description ? <p className="module-description">{description}</p> : null}
            {children}
        </div>
    )
}

export default GenericCrudPanel
