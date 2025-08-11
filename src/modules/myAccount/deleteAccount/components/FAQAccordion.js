import React, { useState } from 'react';
import { DinoAccordion } from '../../../../components';
import { ScrollView } from 'react-native';
import Color from '../../../../resources/values/Color';
import AnswerFilter from './AnswerFilter';

export const FAQAccordion = ({ faq = [] }) => {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const handleIsExpanded = index => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };
  return (
    faq.length && (
      <ScrollView>
        {faq.map(({ question, answer }, index) => (
          <DinoAccordion
            key={question}
            expanded={index === expandedIndex}
            onHeaderPress={() => handleIsExpanded(index)}
            title={{ text: question, color: Color.second }}
            iconColor={Color.second}>
            <AnswerFilter answer={answer} />
          </DinoAccordion>
        ))}
      </ScrollView>
    )
  );
};
