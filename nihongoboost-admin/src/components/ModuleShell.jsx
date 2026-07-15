function ModuleShell({ title, description, children }) {
    return (
        <section className="module-card">
            <h2>{title}</h2>
            {description ? <p className="module-description">{description}</p> : null}
            {children}
        </section>
    )
}

export default ModuleShell
