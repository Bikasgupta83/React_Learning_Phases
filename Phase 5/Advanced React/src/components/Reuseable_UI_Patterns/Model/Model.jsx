function Model({isOpen, onClose, children}){
    if(!isOpen){
        return null;
    }

    return(
        <div className="modal-overlay">
            <div className="modal-content"
                role="dialog"
            >
                {children}
            </div>

            <button onClick={onClose}>Close</button>
        </div>
    )
}

export default Model;