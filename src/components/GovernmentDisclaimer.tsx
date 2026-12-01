import { useEffect, useRef, useState } from 'react'
import { content } from '../content'

const STORAGE_KEY = 'jiazhou-government-disclaimer-v1'
const currentGovernmentPositions = content.positions
  .filter(({ end, usgov }) => end === null && usgov)
  .map(({ id }) => id)
  .sort()
const acknowledgement = JSON.stringify(currentGovernmentPositions)

function wasAcknowledged() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === acknowledgement
  } catch {
    return false
  }
}

export function GovernmentDisclaimer() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [acknowledged, setAcknowledged] = useState(wasAcknowledged)
  const shouldShow = currentGovernmentPositions.length > 0 && !acknowledged

  useEffect(() => {
    const dialog = dialogRef.current
    if (!shouldShow || !dialog) return

    if (!dialog.open) dialog.showModal()
    return () => dialog.close()
  }, [shouldShow])

  const acknowledge = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, acknowledgement)
    } catch {
      // Acknowledgement still works when browser storage is unavailable.
    }
    dialogRef.current?.close()
    setAcknowledged(true)
  }

  if (!shouldShow) return null

  return (
    <dialog
      className="government-disclaimer no-print"
      ref={dialogRef}
      aria-labelledby="government-disclaimer-title"
      aria-describedby="government-disclaimer-message"
      onCancel={(event) => event.preventDefault()}
    >
      <h2 id="government-disclaimer-title">Disclaimer</h2>
      <p id="government-disclaimer-message">
        The views and opinions provided herein are my own and do not necessarily represent the views of the U.S. government or my agency.
      </p>
      <div className="government-disclaimer__actions">
        <button className="button button--primary" type="button" onClick={acknowledge} autoFocus>
          Acknowledge
        </button>
      </div>
    </dialog>
  )
}
