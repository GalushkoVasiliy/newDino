import * as React from 'react';
import Svg, { Defs, ClipPath, Path, G } from 'react-native-svg';

export function LegalPaper(props) {
  return (
    <Svg
      id="Capa_1"
      data-name="Capa 1"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 35.16 37.25"
      {...props}>
      <Defs>
        <ClipPath id="clippath">
          <Path d="M0 0H35.16V37.25H0z" fill="none" />
        </ClipPath>
      </Defs>
      <G clipPath="url(#clippath)">
        <Path
          d="M26.17 14.84H10.6V16h15.57v-1.16zm-11.44-3.62h7.34v-1.16h-7.34v1.16zm11.44 7.75H10.6v1.16h15.57v-1.16zm0 4.11h-4.68v1.16h4.68v-1.16zm7.8 10.62c0 1.31-1.07 2.38-2.38 2.38H12.37l.15-.18c.51-.62.8-1.4.81-2.2v-.11h20.65v.11zm1.19-1.18H12.19v1.12c0 1.36-1.11 2.47-2.47 2.47S7.25 35 7.25 33.64V3.61c-.02-.8-.31-1.58-.82-2.2l-.15-.18h20.66c1.31 0 2.38 1.07 2.38 2.38v27.33h1.14V3.61A3.638 3.638 0 0026.83 0H3.61A3.64 3.64 0 000 3.61V6.9h4.5V5.76H1.16V3.61c0-1.36 1.11-2.47 2.47-2.47S6.1 2.25 6.1 3.61v30.02a3.64 3.64 0 003.61 3.61h21.83a3.64 3.64 0 003.61-3.61v-1.12z"
          fill="#00633a"
        />
      </G>
    </Svg>
  );
}
