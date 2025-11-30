/*
  File: index.tsx
  Path: src/pages/temp/index.tsx
  Route: /pages/temp/index
  Description: 页面模板
               使用时修改 `Temp` 为对应的页面名
  Author: xielin
  Created Date: 2024-03-06 15:09:20
  Modified By: xielin
  Last Modified: 2024-03-06 15:09:24
  Contact: http://www.seastart.cn
  版权所有（c）2015-2024杭州风远科技有限公司。保留所有权利。
  本产品受版权保护，并根据限制复制、分发和反编译的许可证。
*/
import { useEffect, useState } from 'react';
import styles from "./index.module.scss";

export default function Temp() {

  const [state, setState] = useState({
    name: 'Temp'
  });

  useEffect(() => {
    console.log('Temp loaded.')
  }, [])

  return (
    <div className={styles.temp}>
      {state.name}
    </div>
  )
}

