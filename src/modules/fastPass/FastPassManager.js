export default class FastPassManager {

  static getEndTime = (data) => {
    return data && data.end_time
      ? data.end_time : '';
  };

  static getId = (data) => {
    return data && data.id
      ? data.id : 0;
  };

  static getIsPickable = (data) => {
    return data && data.is_pickable
      ? data.is_pickable : false;
  };

  static getIsActive = (data) => {
    return data && data.is_active
      ? data.is_active : false;
  };

  static getStartTime = (data) => {
    return data && data.start_time
      ? data.start_time : '';
  };

  static getParentStore = (data) => {
    return data && data.parent_store
      ? data.parent_store : '';
  };

}


export const getCodeQr = (imagesBaseHost, imagesPaths, qrPaths, qrId) => {
  return `${imagesBaseHost}${imagesPaths}/${qrPaths}/${qrId}`;
};
