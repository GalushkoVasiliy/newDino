import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

export function Information(props) {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      {...props}>
      <Path
        clipRule="evenodd"
        d="M12 3.75a8.25 8.25 0 100 16.5 8.25 8.25 0 000-16.5zM2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm9.75-.75a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0V12a.75.75 0 01.75-.75zM12 8a1 1 0 100 2h.01a1 1 0 100-2z"
        fillRule="evenodd"
      />
      <Path
        xmlns="http://www.w3.org/2000/svg"
        clipRule="evenodd"
        d="M12 3.75a8.25 8.25 0 100 16.5 8.25 8.25 0 000-16.5zM2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm9.75-.75a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0V12a.75.75 0 01.75-.75zM12 8a1 1 0 100 2h.01a1 1 0 100-2z"
        fillRule="evenodd"
      />
    </Svg>
  );
}
