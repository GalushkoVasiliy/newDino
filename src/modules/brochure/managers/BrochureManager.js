const isoToJson = [
    {iso: "&ordf;", utf8: "ª"},
    {iso: "&ordm;", utf8: "º"},
    {iso: "&aacute;", utf8: "á"},
    {iso: "&eacute;", utf8: "é"},
    {iso: "&iacute;", utf8: "í"},
    {iso: "&oacute;", utf8: "ó"},
    {iso: "&uacute;", utf8: "ú"},
    {iso: "&Aacute;", utf8: "Á"},
    {iso: "&Eacute;", utf8: "É"},
    {iso: "&Iacute;", utf8: "Í"},
    {iso: "&Oacute;", utf8: "Ó"},
    {iso: "&Uacute;", utf8: "Ú"},
    {iso: "&iquest;", utf8: "¿"},
    {iso: "&iexcl;", utf8: "¡"},
    {iso: "&quest;", utf8: "?"},
    {iso: "&excl;", utf8: "!"},
  ];
const extensionImage = '.jpg';
const extensionPDF = '.pdf';

export default class BrochureManager {

  static getEnabled = (data) => {
    return data && data.enabled
      ? data.enabled : false;
  }

  static getTitle = (data) => {
    return data && data.name
      ? data.name : '';
  };

  static getPDF = (data) => {
    return data && data.id
      ? `${data.id}${extensionPDF}` : '';
  };

  static getImage = (data) => {
    return data && data.id
      ? `${data.id}${extensionImage}` : '';
  };

  static getKey = (data) => {
    return data && data.key
      ? data.key : '';
  };

  static getLabel = (data) => {
    return data && data.label
      ? data.label : '';
  };

  static getOffers = (data) => {
    return data && data.offers
      ? data.offers : [];
  };

  static parseToJson = (title) => {
    isoToJson.map((item) => {
      if (title.includes(item.iso)) {
        title = title.replace(item.iso, item.utf8);
      }
    });
    return title;

  }
}
