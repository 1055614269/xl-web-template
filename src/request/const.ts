
// 请求是否成功
export enum RequestSuccessEnum {
    /**
     * 请求成功
     */
    Success = 200,
    /**
     * 请求失败
     */
    Fail = 500,
}

// 成功后服务器返回字段  如：code 
export enum RequestSuccessFieldEnum {
    /**
     * 请求成功
     */
    Success = "api_code",

    /**
     * 请求失败
     */
    Fail = "api_code",

    /**
     * code
     */
    Code = "api_code",

    /**
     * data 数据
     */
    Data = "data",

    /**
     * message
     */
    Message = "api_msg",

    /**
     * total
     */
    Total = "total",


}


