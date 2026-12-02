import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { RadioGroup } from '@base-ui/react/radio-group';
import { Radio } from '@base-ui/react/radio';

function App() {
  const [value, setValue] = React.useState('day');

  return (
    <div>
      <p>Build: @base-ui/react 1.9.0 (latest release)</p>
      <button type="button">Before</button>
      <RadioGroup aria-label="View" value={value} onValueChange={setValue}>
        <Radio.Root value="day">Day</Radio.Root>
        <Radio.Root value="week">Week</Radio.Root>
        <Radio.Root value="month">Month</Radio.Root>
      </RadioGroup>
      <button type="button" onClick={() => setValue('month')}>
        Select Month from outside
      </button>
      <p>
        value: <output id="value">{value}</output>
      </p>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
