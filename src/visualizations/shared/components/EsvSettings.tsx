import { useId, useState } from 'react';
import { ESV_NOTICE, setEsvKey, setEsvWanted, useEsvState } from '../../../translations/esv.ts';
import styles from './controls.module.css';

/**
 * Turns on the ESV over the English text, with the reader's own key from api.esv.org.
 * The text is fetched in the reader's browser for the verses on screen and not stored.
 */
export function EsvSettings() {
  const { key, wanted, status } = useEsvState();
  const [draft, setDraft] = useState(key);
  const inputId = useId();
  return (
    <div className={styles.group}>
      <p className={styles.groupLabel}>ESV</p>
      <label className={styles.choice}>
        <input
          type="checkbox"
          checked={wanted}
          onChange={(event) => {
            setEsvWanted(event.target.checked);
          }}
        />
        Show the English Standard Version with my own key
      </label>
      {wanted && (
        <>
          <label className={styles.hint} htmlFor={inputId}>
            Your API key from api.esv.org
          </label>
          <input
            id={inputId}
            className={styles.select}
            type="password"
            autoComplete="off"
            spellCheck={false}
            value={draft}
            placeholder="Paste the key here"
            onChange={(event) => {
              setDraft(event.target.value);
            }}
            onBlur={() => {
              if (draft.trim() !== key) setEsvKey(draft);
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') setEsvKey(draft);
            }}
          />
          <p className={styles.hint} role="status">
            {status.kind === 'on' && 'On. Verses switch to the ESV as they load.'}
            {status.kind === 'needs-key' && 'Paste a key to turn it on.'}
            {status.kind === 'failed' && `Showing the BSB: ${status.message}.`}
          </p>
          {status.kind === 'failed' && (
            <button
              type="button"
              className={styles.select}
              onClick={() => {
                setEsvKey(draft);
              }}
            >
              Try again
            </button>
          )}
          <p className={styles.hint}>
            To get a key: sign in at{' '}
            <a href="https://api.esv.org/" target="_blank" rel="noreferrer">
              api.esv.org
            </a>
            , choose “Create an application”, and describe it as personal, non-commercial Bible
            study. The key stays in this browser; ESV text is fetched only for the verses on screen
            and is not saved. Search and the links still use the BSB.
          </p>
          <p className={styles.hint}>{ESV_NOTICE}</p>
        </>
      )}
    </div>
  );
}
