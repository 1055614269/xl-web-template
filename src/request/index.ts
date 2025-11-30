import { message } from "antd";
import axios from "axios";
import pako from 'pako';
import COMM from "./comm";
import { getLocal, removeLocal } from "./auth";
import { errorException } from "./axios.error"; //http异常处理
import { RequestSuccessEnum, RequestSuccessFieldEnum } from "./const";

// 请求路径
const BaseUrl = "/v1";

//axios默认配置请求的api基础地址
axios.defaults.baseURL = COMM.IS_DEV ? BaseUrl : COMM.SERVER_ADDRESS;

// const TOKEN_NAME = "token"; // token

//头部配置
function Headers(data: any) {
  let User = getLocal();
  let access_token = "";
  if (
    User &&
    User[COMM.TOKEN_USER_ACCES] &&
    User[COMM.TOKEN_USER_ACCES] !== ""
  ) {
    access_token = User[COMM.TOKEN_USER_ACCES];
  }

  let cfg: any = {
    headers: {
      // "Content-Type": "application/json;charset=UTF-8",
      // 'Content-Encoding': 'gzip',
      // 'Content-Type': 'multipart/form-data;'
      'Content-Type': 'application/json'
      // 'Content-Type': 'application/x-www-form-urlencoded'
    },
    timeout: 0, // 30e3 超时设置,超时进入错误回调，进行相关操作
  };

  if (data && data.__gzip) {
    cfg.headers['Content-Encoding'] = 'gzip';
    delete cfg.headers['Content-Type'];
    delete data.__gzip;
  }

  if (data && data instanceof FormData) {
    cfg.headers["Content-Type"] = "multipart/form-data";
  }

  // 添加 token
  // cfg.headers[COMM.TOKEN_USER_ACCES_FIELD] = access_token;

  return cfg;
}

// ajax请求统一增加请求头
axios.interceptors.request.use(
  (config) => {
    let data = config.data;
    if (data && data.__gzip) {
      config.data = pakoCompress(data);
    }
    let cfg = Headers(data);
    config.headers = {
      ...config.headers,
      ...cfg.headers,
    };

    config.timeout = cfg.timeout;
    return config;
  },
  (err) => {
    return null;
  }
);

function onValidKey(
  key: string | number | symbol,
  object: any
): key is keyof typeof object {
  return object[key];
}

//返回参数
interface RequestData {
  code: any;
  data: any;
  list: any[];
  message: string;
  state: boolean;
  reason: string;
  total?: number;
}

/**
 * 预处理请求数据库返回的数据
 * @param {*} then
 * @param {*} that
 * @param {*} receive
 */
function PretreatmentData(
  then: { success: any; error?: any },
  that: RequestData,
  receive: any
) {
  if (receive && receive[RequestSuccessFieldEnum.Code] === RequestSuccessEnum.Success) {
    if (Array.isArray(receive[RequestSuccessFieldEnum.Data])) {
      //  true：数组  false：对象
      that.list = receive[RequestSuccessFieldEnum.Data];;
      that.data = {};
    } else {
      that.list = [];
      that.data = receive[RequestSuccessFieldEnum.Data];
    }
    that.code = receive[RequestSuccessFieldEnum.Code];
    that.state = true;
    if (receive[RequestSuccessFieldEnum.Total] && receive[RequestSuccessFieldEnum.Total] >= 0) {
      that.total = receive[RequestSuccessFieldEnum.Total];
    }
    that.message = receive[RequestSuccessFieldEnum.Message] ? receive[RequestSuccessFieldEnum.Message] : "操作成功";
    then.success(that);
  } else {
    that.data = {};
    that.list = [];
    that.code = receive[RequestSuccessFieldEnum.Code];
    that.state = false;
    that.message = receive[RequestSuccessFieldEnum.Message] ? receive[RequestSuccessFieldEnum.Message] : "操作失败";
    let Exception = onValidKey(receive[RequestSuccessFieldEnum.Code], errorException) as any;
    if (typeof Exception === "function") {
      Exception(receive);
    } else {
      // 其他未知错误
      message.error(receive[RequestSuccessFieldEnum.Code]);
    }
    then.error(that);
  }
}

/**
 * 请求错误数据预处理
 * @param {*} then
 * @param {*} that
 * @param {*} error
 */
function ErrorPretreatmentData(
  then: { error: any },
  that: RequestData,
  error: any
) {
  that.list = [];
  that.data = {};
  that.code = error[RequestSuccessFieldEnum.Code];
  that.state = false;
  that.message = error[RequestSuccessFieldEnum.Message];
  try {
    that.reason = error.response[RequestSuccessFieldEnum.Message];
    let Exception = onValidKey(error.response[RequestSuccessFieldEnum.Code], errorException) as any;
    if (typeof Exception === "function") {
      Exception(error);
    } else {
      // 其他未知错误
      message.error(error[RequestSuccessFieldEnum.Message]);
    }
    then.error(that);
  } catch (err) { }
}

/**
 * 对象转&拼接
 * @param {*} param
 * @returns
 */
function ParseParam(param?: any) {
  let paramStr = "";
  if (!param) {
    return paramStr;
  }
  for (const i in param) {
    if (paramStr === "") {
      paramStr += "?" + i + "=" + encodeURIComponent(param[i]);
    } else {
      paramStr += "&" + i + "=" + encodeURIComponent(param[i]);
    }
  }
  return paramStr;
}

// pako压缩
function pakoCompress(data: any) {
  return pako.gzip(JSON.stringify(data));
}

/**
 * 请求成功 200
 * @param {*} then
 * @param {*} response
 */
function SuccessPretreatment(
  then: { isPretreatment: boolean; success: (arg0: any) => void },
  response: any
) {
  console.info("SUCCESS:", response.config.url, response);
  let receive = response ? response[RequestSuccessFieldEnum.Data] : response;
  if (receive && receive[RequestSuccessFieldEnum.Code] === RequestSuccessEnum.Fail) {
    message.error(`${receive.message}`);
  }
  if (then.isPretreatment) {
    // 预处理数据
    PretreatmentData(then, {} as RequestData, receive);
  } else {
    then.success(receive);
  }
}

/**
 * 请求失败
 * @param {*} then
 * @param {*} error
 */
function ErrorPretreatment(
  then: { isPretreatment: boolean; error: (arg0: any) => void },
  error: any
) {

  // if (error) {
  //   message.error(`${error.message}`);
  // }
  if (then.isPretreatment) {
    // 预处理数据
    ErrorPretreatmentData(then, {} as RequestData, error);
  } else {
    // message.error(`${error.data.message}`);
    then.error(error);
  }
  try {
    console.error("ERROR:", error?.config?.url, error);
  } catch (err) { }
}

/**
 * 配置方法
 */
class configureHttp {
  /**
   * 请求数据是否预处理
   */
  isPretreatment: boolean;

  /**
   * 是否 GZIP压缩
   */
  isGzip: boolean;

  /**
   * 打开预处理数据
   */
  openManage: () => any;

  /**
   * 关闭预处理数据
   */
  shutManage: () => any;

  /**
   * 打开GZIP压缩
   */
  openGZIP: () => any;

  /**
   * 关闭GZIP压缩
   */
  shutGZIP: () => any;

  constructor() {
    this.isPretreatment = COMM.IS_PRETREATMENT;
    this.isGzip = COMM.IS_GZIP;
    this.openManage = () => {
      this.isPretreatment = true;
      return this;
    };
    this.shutManage = () => {
      this.isPretreatment = false;
      return this;
    };
    this.openGZIP = () => {
      this.isGzip = true;
      return this;
    }
    this.shutGZIP = () => {
      this.isGzip = false;
      return this;
    }

  }
}

/**
 * 返回数据(手写Promise)
 */
export class then extends configureHttp {
  /**
   * 成功返回
   */
  success: (response: any) => void;

  /**
   * 错误返回
   */
  error: (error: any) => void;

  /**
   * 挂载方法
   */
  then: (
    successCall?: ((response: any) => void) | undefined,
    errorCall?: ((error: any) => void) | undefined
  ) => then;

  constructor(executor: any, data?: any) {
    // executor执行Promise的resolve和reject => executor(resolve, reject)
    super();
    this.success = () => { };
    this.error = () => { };
    this.then = (
      successCall?: (response: any) => void,
      errorCall?: (error: any) => void
    ) => {
      if (successCall) this.success = successCall;
      if (errorCall) this.error = errorCall;
      return this;
    };
    if (this.isGzip) {
      data.__gzip = true;
    }
    executor(this, data);
  }
}

/**
 * 自定义http请求
 */
class $http {
  _httpGet: (usr: string, condition?: any) => then;
  _httpPut: (usr: string, condition?: any) => then;
  _httpDelete: (usr: string, condition?: any) => then;
  _httpPost: (usr: string, condition?: any) => then;
  _httpAll: (http: then[]) => then;

  constructor() {
    /**
     * get请求
     */
    this._httpGet = (usr, condition) => {
      return new then((then: any, data: any) => {
        axios
          .get(usr + ParseParam(data))
          .then(
            SuccessPretreatment.bind(this, then),
            ErrorPretreatment.bind(this, then)
          );
      }, condition);
    };

    /**
     * post请求
     */
    this._httpPost = (usr, condition) => {
      return new then((then: any, data: any) => {
        axios
          .post(usr, data)
          .then(
            SuccessPretreatment.bind(this, then),
            ErrorPretreatment.bind(this, then)
          );
      }, condition);
    };

    /**
     * put请求
     */
    this._httpPut = (usr, condition) => {
      return new then((then: any, data: any) => {
        axios
          .post(usr, data)
          .then(
            SuccessPretreatment.bind(this, then),
            ErrorPretreatment.bind(this, then)
          );
      }, condition);
    };

    /**
     * delete请求
     */
    this._httpDelete = (usr, condition) => {
      return new then((then: any, data: any) => {
        axios
          .post(usr, data)
          .then(
            SuccessPretreatment.bind(this, then),
            ErrorPretreatment.bind(this, then)
          );
      }, condition);
    };

    /** 批量请求 */
    this._httpAll = (http: then[]) => {
      return new then((then: any) => {
        Promise.all(http).then(
          (res: any) => {
            then.success(res);
          },
          (res: any) => {
            then.error(res);
          }
        );
      });
    };
  }
}

let PromptAnException = true;

/* 响应拦截器 */
axios.interceptors.response.use(
  (response: any) => {
    PromptAnException = true;

    // 请求成功后拦截预处理
    return response;
  },
  function (error: any) {
    if (error && error.response) {
      switch (error.response.status) {
        case 400:
          error.message = "请求错误(400)";
          break;

        case 401:
          if (error.response.data && error.response.data.message) {
            error.message = error.response.data.message;
          } else {
            error.message = "未授权，请重新登录(401)";
          }
          break;

        case 403:
          error.message = "拒绝访问(403)";
          break;

        case 404:
          error.message = "请求出错(404)";
          break;

        case 406:
          error.message = "请求的格式不可得(406)";
          break;

        case 408:
          error.message = "请求超时(408)";
          break;

        case 410:
          error.message = "请求的资源被永久删除，且不会再得到的(410)";
          break;

        case 422:
          error.message = "当创建一个对象时，发生一个验证错误(422)";
          break;

        case 500:
          error.message = "服务器错误(500)";
          break;

        case 501:
          error.message = "服务未实现(501)";
          break;

        case 502:
          error.message = "网络错误(502)";
          break;

        case 503:
          error.message = "服务不可用(503)";
          break;

        case 504:
          error.message = "网络超时(504)";
          break;

        case 505:
          error.message = "HTTP版本不受支持(505)";
          break;

        default:
          error.message = `连接出错(${error.response.status})!`;
      }
    } else {
      error.message = "服务器连接失败!";
    }
    if (error && error.response && error.response.status < 500) {
      if (error.response?.data?.code === 2000) {
        if (PromptAnException) {
          PromptAnException = false;
          message.warning(`${error.message}`);
        }
      } else {
        message.warning(`${error.message}`);
      }
    } else {
      message.error(`${error.message}`);
    }
    if (!error || (error.response && 401 === error.response.status)) {
      setTimeout(() => {
        removeLocal();
        window.location.href = "/Login";
      }, 2000);
      // 清理缓存
      removeLocal();
      return false;
    }
    return Promise.reject(error);
  }
);

/**
 * 请求成功后拦截预处理
 */
const http = new $http();

export default http;
