import React from 'react';
import { TouchableOpacity } from 'react-native';
import { DinoText } from '../../../../components';
import Color from '../../../../resources/values/Color';
import { openPhoneCallLog } from '../utils';
import Routing from '../../../../Routing';
import { TEXT_MATCH_REGEX } from '../../../../utils';
import { AppRegex } from '../../../../utils/AppRegex';

const BaseTextComponent = ({ text, isSelectable = false }) => {
  return (
    <DinoText
      isSelectable={isSelectable}
      color={Color.primary}
      fontWeight="600">
      {text}
    </DinoText>
  );
};
const ChangePasswordComponent = ({ text }) => {
  return (
    <TouchableOpacity onPress={() => Routing.pop()}>
      <BaseTextComponent text={text} />
    </TouchableOpacity>
  );
};
const PhoneComponent = ({ text }) => {
  return (
    <TouchableOpacity onPress={() => openPhoneCallLog(text)}>
      <BaseTextComponent text={text} isSelectable />
    </TouchableOpacity>
  );
};
const answerTypeComponent = text => {
  const trimmedText = text;
  if (text.includes('ñ')) {
    return <ChangePasswordComponent text={text} />;
  }
  if (AppRegex.onlyNumbers.test(trimmedText.replace(/\s+/g, ''))) {
    return <PhoneComponent text={text} />;
  }

  return <BaseTextComponent text={text} />;
};

const AnswerFilter = ({ answer }) => {
  if (!answer) {
    return;
  }
  const parts = answer.split(TEXT_MATCH_REGEX);

  const replacedText = parts.map((part, index) => {
    if (index % 2 === 1) {
      return answerTypeComponent(part);
    } else {
      return part;
    }
  });

  return (
    <DinoText justifyText color={Color.gray}>
      {replacedText}
    </DinoText>
  );
};

export default AnswerFilter;
