import { message } from "antd";
import { RequestSuccessFieldEnum } from "./const";

// 错误处理
const commonErrHandler = {

	404: function (item: any) {
		// 打印log日志
		message.info(`${item[RequestSuccessFieldEnum.Message]}`);

	}
};

// 业务错误处理
const passportErrHandler = {
	1001: function (item: any) {
		// 打印log日志
		message.info(`${item[RequestSuccessFieldEnum.Message]}`);
	}
};
export const errorException = {
	...commonErrHandler,
	...passportErrHandler
} 
