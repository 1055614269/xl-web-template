const path = require("path");

module.exports = {
  // webpack 配置
  webpack: {
    // 配置别名
    alias: {
      // 约定：使用 @ 表示 src 文件所在路径
      "@": path.resolve(__dirname, "src"),
    },
  },
  style: {
    sass: {
      loaderOptions: (sassLoaderOptions, { env, paths }) => {
        sassLoaderOptions.additionalData = `@import "${path.resolve(__dirname, 'src/styles/var.scss')}";`;
        return sassLoaderOptions;
      },
    },
  },
};
