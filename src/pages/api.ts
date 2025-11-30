import $http, { then } from "@/request/index";


// 上传图片 /upload/index
export const onImgUpload = (data:any) => $http._httpPost("/upload/index",data);



// 合并请求
export const getAll = (data:string[]) => $http._httpAll([
    // $http._httpGet("/oss/file/address",data[0]),
    // $http._httpGet("/device/site-info/qrCode",data[1]),
]);

// 合并请求
export const mergeRequest = (http:then[]) => $http._httpAll(http);
