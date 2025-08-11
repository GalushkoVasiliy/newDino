
export default class OnboardingManager {

  static getText = (data) => {
    return data && data.text
      ? data.text.replace(/\\n/g, '\n') : '';
  };

  static getTitle = (data) => {
    return data && data.title
      ? data.title : '';
  };

  static getButtonText = (data) => {
    return data && data.button_text
      ? data.button_text : '';
  };

  static getIcon= (imagesBaseHost, imagesPaths, data) => {
    return data && data.icon
      ? `${imagesBaseHost}${imagesPaths}/${data.icon}` : '';
  };

  static getImage= (imagesBaseHost, imagesPaths, data) => {
    return data && data.image
      ? `${imagesBaseHost}${imagesPaths}/${data.image}` : '';
  };

}
