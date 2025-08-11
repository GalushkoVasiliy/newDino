export const TEXT_MATCH_REGEX = /#@([\s\S]*?)@#/;
export const TEXT_STRING_MATCH_REGEX = /\{([^}]+)\}/g;
export const TEXT_VALUE_BY_SHIPPING_TYPE_REGEX = /%([^$]+)\$s/g;

export const replaceCustomValueByShippingType = (valueToReplace, newValue) => {
  const resultado = valueToReplace.replace(
    TEXT_VALUE_BY_SHIPPING_TYPE_REGEX,
    newValue,
  );
  return resultado;
};

export const VALUE_BY_SHIPPING_TYPE = {
  DELIVERY_HOME: '%1$s',
  PICK_SHOP: '%2$s',
  PICK_POINT: '%3$s',
  BOX_OFFICE: '%4$s',
};

/**
 * The `getCustomText` function extracts custom text values from a given string and returns an object
 * with the extracted values as key-value pairs.
 * @param [text] - The `text` parameter is a string that represents the input text. It is optional and
 * defaults to an empty string if not provided.
 * @param [index=1] - The `index` parameter is used to keep track of the current iteration or position
 * in the recursive function calls. It starts with a default value of 1 and is incremented by 1 in each
 * recursive call.
 * @returns an object that contains the matches found in the input text. Each match is represented as a
 * key-value pair in the object, where the key is a string with the format "stringX" (where X is the
 * index of the match) and the value is the matched text surrounded by curly braces.
 */
export const getCustomText = (text = '', index = 1) => {
  const match = TEXT_MATCH_REGEX.exec(text);
  if (!match) {
    return;
  }

  const [, value] = match;
  const newIterationOnText = text.replace(TEXT_MATCH_REGEX, '');
  const matchesObject = {
    [`string${index}`]: `{${value.trim()}}`,
  };

  const matchesObjectRemaining = getCustomText(newIterationOnText, index + 1);

  return { ...matchesObjectRemaining, ...matchesObject };
};

/**
 * The `replaceText` function replaces all occurrences of a specific pattern in a given text with a
 * placeholder string and returns the modified text along with a counter indicating the number of
 * replacements made.
 * @param text - The `text` parameter is the input string that you want to replace the text in. It can
 * be any valid string.
 * @param [counter=1] - The `counter` parameter is used to keep track of the number of replacements
 * made in the `text` string. It is initialized with a default value of 1.
 * @returns an object with two properties: "textReplaced" and "counter". The "textReplaced" property
 * contains the modified text with the matched pattern replaced by a placeholder string, and the
 * "counter" property contains the number of replacements made.
 */
export function replaceText(text, counter = 1) {
  const match = TEXT_MATCH_REGEX.exec(text);

  if (!match) {
    return { textReplaced: text, counter: counter - 1 };
  }

  const newText = text.replace(TEXT_MATCH_REGEX, `{string${counter}}`);
  return replaceText(newText, counter + 1);
}
