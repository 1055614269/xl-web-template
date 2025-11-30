const { createProxyMiddleware } = require("http-proxy-middleware");

const BaseUrl = "http://192.168.0.228:8084/"; // 主机及端口

module.exports = function (app) {
  app.use(
    createProxyMiddleware("/v1", {
      target: BaseUrl,
      changeOrigin: true,
      pathRewrite: {
        "^/v1": ""
      }
    })
  );
};
