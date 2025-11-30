/*
  File: index.tsx
  Path: src/components/temp/index.tsx
  Route: /components/temp/index
  Description: 组件模板
               使用时修改 `Temp` 为对应的组件名
  Author: xielin
  Created Date: 2024-03-05 09:43:01
  Modified By: xielin
  Last Modified: 2024-03-05 09:43:06
  Contact: http://www.seastart.cn
  版权所有（c）2015-2024杭州风远科技有限公司。保留所有权利。
  本产品受版权保护，并根据限制复制、分发和反编译的许可证。
*/
import styles from "./index.module.scss";
import { useEffect, useState } from 'react';


/**
 * 重要，这里的props需要准确定义，关乎到使用的入参提示等
 */
interface TempProps {
  children?: any;
}

export default function Temp(props: TempProps) {
  const { children } = props;

  const [state, setState] = useState({
    name: 'Temp'
  });

  useEffect(() => {
    console.log('Temp loaded.')
    setState({
      name: 'Temp'
    });
  }, [])

  return (
    <div className={styles.temp}>
      <div>{state.name}</div>
      {children}
    </div>
  )
}

