'use client'

import { useLiff } from '../components/liff-provider'
import styles from "./page.module.css";

export default function Page() {
  const { liff, liffError } = useLiff()
  return (
    <div className={styles.main}>
      <h1>create-liff-app</h1>
      {liff && <p>LIFF init succeeded.</p>}
      {liffError && (
        <>
          <p>LIFF init failed.</p>
          <p>
            <code>{liffError}</code>
          </p>
        </>
      )}
      <a
        href="https://developers.line.biz/ja/docs/liff/"
        target="_blank"
        rel="noreferrer"
      >
        LIFF Documentation
      </a>
    </div>
  );
};
