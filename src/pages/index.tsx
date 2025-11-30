/*
  File: index.tsx
  Path: src/page/index.tsx
  Route: /
  Description: 主页面
  Author: xielin
  Created Date: 2021-06-25 16:10:00
  Modified By: xielin
  Last Modified: 2021-06-25 16:10:00
*/
import { useEffect, useState } from "react";
import styles from "./index.module.scss";
import { Button } from "antd";
import Temp from "@/components/temp";
import I18N from "@/utils/i18n";

export default function Index() {

  const [state, setState] = useState<AppState["user"]>({
    name: 'Index',
    locale: I18N.locale
  });

  const onButtonClick = () => {
    let locale = I18N.locale;
    if (locale === 'zh') {
      locale = 'en';
    } else {
      locale = 'zh';
    }
    I18N.setLocale(locale);
    setState({
      ...state,
      locale: locale
    });
  }
  // 初始化页面
  useEffect(() => {

  }, []);

  return (
    <div className={styles.Index}>
      <Temp>
        <Button onClick={onButtonClick} type='primary'>点击更换语言：{state.locale}</Button>
        <div>{I18N.$t('hello')}</div>
      </Temp>
    </div>
  );
}


