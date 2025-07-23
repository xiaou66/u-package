const cssPrefix = import.meta.env.VITE_U_PREFIX;


export function getUtoolsClassPrefix(...values: string[]) {
  return cssPrefix + '-' + values.join('-');
}

export function getBuildCurrentUtoolsClassPrefix(...values: string[]) {
  const prefix = values.join('-');
  return (...values: string[]) => getUtoolsClassPrefix(prefix, ...values);
}
