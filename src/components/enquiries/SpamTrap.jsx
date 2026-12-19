import React from 'react';

/** A field people cannot see or reach. Only automated form fillers complete it, and the backend refuses those. */
export const SpamTrap = ({ value, onChange }) => (
  <div aria-hidden="true" className="hidden">
    <label>
      Leave this empty
      <input type="text" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  </div>
);

export default SpamTrap;
