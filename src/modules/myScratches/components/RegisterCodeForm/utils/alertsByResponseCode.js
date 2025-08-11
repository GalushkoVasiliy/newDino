export const ResponseCodeType = {
  NOT_IN_RGPD: '-9',
  CODE_NOT_EXISTS: '-1',
  SUCCESS: '0',
  GENERIC_ERROR: '-0',
};
export const AlertsByResponseCode = {
  [ResponseCodeType.CODE_NOT_EXISTS]: {
    title: 'registerCodeForRaffle.alerts.register.codeDoesNotExist.title',
    content: 'registerCodeForRaffle.alerts.register.codeDoesNotExist.content',
    action: () => {},
  },
  [ResponseCodeType.GENERIC_ERROR]: {
    title: 'registerCodeForRaffle.alerts.register.onRequestFailed.title',
    content: 'registerCodeForRaffle.alerts.register.onRequestFailed.content',
    action: () => {},
  },
  [ResponseCodeType.NOT_IN_RGPD]: {
    title: '',
    content: '',
    action: action => action(),
  },
  [ResponseCodeType.SUCCESS]: {
    title: 'registerCodeForRaffle.alerts.register.onSuccess.title',
    content: 'registerCodeForRaffle.alerts.register.onSuccess.content',
    action: action => action(),
  },
  closeButton: {
    title: 'registerCodeForRaffle.alerts.register.closeButton',
    action: action => action(),
  },
};
