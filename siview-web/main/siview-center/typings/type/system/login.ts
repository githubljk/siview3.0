import type { User } from '/#/type/system/user'

export interface LoginParams {
    username: string;
    password: string;
    code: string; // 二维码字符串
    uuid: string
}

export interface LoginResponse {
    baseTokenInfo: {
        jti: string;
        token: string;
        expiresIn: number;
        tokenType: string;
    };
    appTokenInfo: {
        jti: string;
        token: string;
        expiresIn: number;
        tokenType: string;

    };
    user: User
}
