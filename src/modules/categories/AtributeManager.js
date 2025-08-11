import { Linking } from 'react-native';

export const createSocialMediaPressableLink = (socialMediaArray = []) => {
  let newArray = null;
  if (!socialMediaArray?.length) {
    return null;
  }

  newArray = socialMediaArray?.map((socialMediaItem, index) => {
    return {
      ...socialMediaItem,
      id: index,
      hasUrlImage: true,
      secure: false,
      onPress: () => Linking.openURL(socialMediaItem?.url),
    };
  });

  return newArray;
};
