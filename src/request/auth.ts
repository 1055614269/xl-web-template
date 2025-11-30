

const TokenKey = "Authorization$://"; //授权码

/*
 * 获取getItem
 * */
export function getLocal(Key?: string | undefined) {
  let local = localStorage.getItem(Key ? Key : TokenKey) as any;
  return local ? JSON.parse(local) : null;
}

/*
 * 设置setItem
 * */
export function setLocal(params: any, Key?: string) {
  return localStorage.setItem(Key ? Key : TokenKey, JSON.stringify(params));
}

/*
 * 移除removeItem
 * */
export function removeLocal(Key?: string) {
  return localStorage.removeItem(Key ? Key : TokenKey);
}

