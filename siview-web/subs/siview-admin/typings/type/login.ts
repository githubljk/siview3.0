/**
 * 登录相关类型定义
 */

import { User } from "./system"

export interface LoginParams {
  username: string
  password: string
  code?: string
  uuid?: string
}

export interface LoginResponse {
  jti: string;
  accessToken: string;
  expiresIn: number;
  tokenType: string;
  user: User
}

export interface TokenInfo {
  accessToken: string
  refreshToken: string
  expiresIn: number
}