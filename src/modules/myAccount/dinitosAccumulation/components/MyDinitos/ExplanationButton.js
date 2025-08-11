import React from 'react';
import { DinoButton, DinoSpacer } from 'components';
import Routing from 'Routing';
import { Platform } from 'react-native';

const customTextSize =
  Platform.OS === 'ios'
    ? `
      const textElements = document.querySelectorAll("span, p");
      textElements.forEach((element) => {
        if (element && element.style && typeof element.style !== 'undefined') {
          element.style.fontSize = "3rem";
        }
      });
    `
    : '';
export const ExplanationButton = ({
  explanationText,
  dinitosCmsBlock,
  setCmsState = () => {},
}) => {
  const _openDinitosCmsBlock = () => {
    if (dinitosCmsBlock) {
      setCmsState('cmsBlockSelect', dinitosCmsBlock);
      Routing.route(Routing.cmsFullScreen, {
        customInjectedJavaScript:
          `const images = document.querySelectorAll("img"); images.forEach(img => {
          if (img && img.style && typeof img.style !== 'undefined') {
            img.style.width = "100%";
          }
        });` + customTextSize,
        title: explanationText,
        isCmsBlock: true,
        hasCustomImgSize: false,
      });
    }
  };

  return (
    <>
      <DinoButton
        onPress={_openDinitosCmsBlock}
        type={'text'}
        buttonText={explanationText}
        underlineText
      />
      <DinoSpacer />
    </>
  );
};
