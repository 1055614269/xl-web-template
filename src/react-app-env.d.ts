/// <reference types="react-scripts" />

// 定义全局状态类型 实例
interface AppState {
    user: {
        name: string;
        locale: string;
    };
    isLoggedIn: boolean;
}