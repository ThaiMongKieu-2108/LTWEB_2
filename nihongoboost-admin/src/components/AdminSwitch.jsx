function AdminSwitch({ mode, onChange }) {
    return (
        <div className="switcher">
            <button type="button" className={mode === 'admin' ? 'switch-btn active' : 'switch-btn'} onClick={() => onChange('admin')}>
                Admin
            </button>
            <button type="button" className={mode === 'user' ? 'switch-btn active' : 'switch-btn'} onClick={() => onChange('user')}>
                User UI
            </button>
        </div>
    )
}

export default AdminSwitch
