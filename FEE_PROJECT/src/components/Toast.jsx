import React from 'react';
import { useApp } from '../context/AppContext';

export default function Toast() {
  const { toastState } = useApp();
  return (
    <div id="toast" className={toastState.show ? 'show' : ''}>
      {toastState.message}
    </div>
  );
}
