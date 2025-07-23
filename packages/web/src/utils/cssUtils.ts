const cssPrefix = 'u-web';


export function getClassPrefix(...values: string[]) {
  return cssPrefix + '-' + values.join('-');
}

export function getBuildCurrentClassPrefix(...values: string[]) {
  const prefix = values.join('-');
  return (...values: string[]) => getClassPrefix(prefix, ...values);
}
