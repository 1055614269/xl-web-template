# `xl-web-template` web端基础模板

### 技术栈 (开发环境)

NodeJS v18.12.1

React 18

Ant Design [https://ant-design.antgroup.com/components/overview-cn/](https://ant-design.antgroup.com/components/overview-cn/)



### 项目结构

```sh
├── public                          // 静态文件
├── src                             // 前端文件
│   ├──components                  // 组件
│   ├──interface                   // 国际化配置 语言
│   ├── pages                      // 页面文件
│       ├── index
│            ├── index.scss
│            └── index.tsx
│       ├── temp                    // 页面模板
│            ├── index.scss
│            └── index.tsx             
│   ├── request                     // 请求处理
│   ├── static                      // 静态文件
│   ├── styles                      // 样式文件
│       └── var.scss                // 样式变量文件，覆盖ui组件的变量
│   ├──utils                        // 工具
│   ├──App.scss                     // app样式
│   ├──App.tsx                      // 路由于全局配置入口文件
│   ├──setupProxy.js                // 代理配置
├── package.json                     // 依赖包
├── tsconfig.json                    // ts配置文件
```
