import locales from '../languages';
import { getLocal, setLocal } from '@/request/auth';

type IMessageType = typeof locales.zh;
type ILocaleType = typeof locales;

let language = getLocal('language') || 'zh';

export default class I18N {
  static locale: keyof ILocaleType = language || 'zh';
  private static message = locales;

  static setLocale(language: keyof ILocaleType): void {
    this.locale = language;
    setLocal(language, 'language');
  }

  static $t(key: keyof IMessageType): string {
    return this.message[this.locale][key];
  }
}
