import ErrorPage from "../pages/error";
import Home from "../pages/home";
import Index from "../pages/index";

/**
 * 路由配置
 * @param {*} path 路由名称
 * @param {*} element 页面内容
 * @param {*} auth 是否授权 授权后可跳过认证
 */
const router = [
  { path: "/*", name: "404", element: <ErrorPage />, auth: true },
  { path: "/", name: "首页1", element: <Index />, auth: true },
  { path: "/Home", name: "首页1", element: <Home /> },
];

export default router;
