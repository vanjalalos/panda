import React from 'react';
import { HONEYPOT_FIELD } from '@/utils/honeypot';

const HoneypotField = () => (
  <div
    aria-hidden="true"
    style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}
  >
    <label>
      Ostavite prazno
      <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
    </label>
  </div>
);

export default HoneypotField;
