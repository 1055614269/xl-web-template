/*
  File: api.ts
  Path: src/pages/temp/api.ts
  Route: /pages/temp/api
  Description: temp 接口请求
  Author: xielin
  Created Date: 2024-03-06 09:28:14
  Modified By: xielin
  Last Modified: 2024-03-06 09:28:18
  Contact: http://www.seastart.cn
  版权所有（c）2015-2024杭州风远科技有限公司。保留所有权利。
  本产品受版权保护，并根据限制复制、分发和反编译的许可证。
*/
import $http from "@/request/index";


// 请求示例
export const getExample = (data: any) => $http._httpGet("/api", data);

// 请求示例2
export const postExample = (data: any) => $http._httpPost("/api", data);

// 合并请求
export const getAll = (data: any[]) => $http._httpAll([
  $http._httpGet("/api", data[0]),
  $http._httpPost("/api", data[1]),
]);

