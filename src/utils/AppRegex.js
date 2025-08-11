export const AppRegex = {
  onlyAlphaNumeric: /^[a-zA-Z0-9\u00f1\u00d1]+$/,
  onlyNumbers: /^\d+$/,
  onlyLetters: /^[a-zA-Z\u00f1\u00d1]+$/,
  notEmpty: /^\S+$/,
  onlyTrue: /^\S+$/,
  fitDni: /^\d{8}[a-hA-Hj-nJ-Np-tP-Tv-zV-Z]$/,
  fitNie: /^[XYZ]\d{7}[a-hA-Hj-nJ-Np-tP-Tv-zV-Z]$/,
  fitNif: /^[KLMXYZ]\d{7}[a-hA-Hj-nJ-Np-tP-Tv-zV-Z]$/,
};
