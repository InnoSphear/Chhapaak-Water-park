import { useState, useEffect } from 'react'
import popupImage from '../assets/popup.png'

const Popup = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const popupDismissed = localStorage.getItem('popupDismissed')
    if (!popupDismissed) {
      setIsVisible(true)
    }
  }, [])

  const handleClose = () => {
    setIsVisible(false)
    localStorage.setItem('popupDismissed', 'true')
  }

  if (!isVisible) return null

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999,
      }}
      onClick={handleClose}
    >
      <div
        style={{ position: 'relative' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          style={{
            position: 'absolute',
            top: '-10px',
            right: '-10px',
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            border: 'none',
            backgroundColor: '#fff',
            cursor: 'pointer',
            fontSize: '18px',
            fontWeight: 'bold',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
            zIndex: 1,
          }}
        >
          ✕
        </button>
        <img
          src={popupImage}
          alt="Popup"
          style={{
            maxWidth: '90vw',
            maxHeight: '90vh',
            borderRadius: '8px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
          }}
        />
      </div>
    </div>
  )
}

export default Popup
