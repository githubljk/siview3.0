// import {
//   AppFrameEnum,
//   AppHttpMethodEnum,
//   AppMethodTypeEnum,
//   BooleanEnum,
//   StatusEnum,
// } from '@/enums';
import { User } from './user'

/** App 应用信息（新接口） */
export interface App {
    /** 应用ID */
    id?: number

    /** 应用唯一标识（必填） */
    appKey: string

    /** 显示名称（必填） */
    appName: string

    /** 描述 */
    description?: string

    /** 前端框架 */
    framework?: string

    /** 构建工具 */
    buildTool?: string

    /** 开发语言 */
    language?: string

    /** 分支列表 */
    branches?: AppBranchVO[]

    /** 依赖的微服务标识列表 */
    serviceCodes?: string[]

    /** 状态 */
    status?: number

    /** 备注 */
    remark?: string

    /** 显示顺序 */
    sort?: number

    /** 创建时间 */
    createTime?: string

    /** 更新时间 */
    updateTime?: string

    /** 创建者 */
    createBy?: string

    /** 更新者 */
    updateBy?: string

    /** 创建用户 */
    createUser?: User

    /** 更新用户 */
    updateUser?: User
}


/** AppBranchVO 应用分支信息（新接口） */
export interface AppBranchVO {
    /** 分支ID */
    id?: number

    /** 关联应用标识（必填） */
    appKey: string

    /** 分支标识（必填） */
    branchKey: string

    /** 分支名称 */
    branchName?: string

    /** 是否主分支 (0否 1是) */
    isMain?: number

    /** 入口地址 */
    url?: string

    /** 可见性 (0公开 1私有) */
    visibility?: number

    /** 开发人员列表(私有分支) */
    developers?: string[]

    /** 状态 */
    status?: number

    /** 备注 */
    remark?: string

    /** 显示顺序 */
    sort?: number

    /** 创建时间 */
    createTime?: string

    /** 更新时间 */
    updateTime?: string

    /** 创建者 */
    createBy?: string

    /** 更新者 */
    updateBy?: string

    /** 创建用户 */
    createUser?: User

    /** 更新用户 */
    updateUser?: User
}

// /** AppBranchVO 应用分支信息（新接口） */
// export interface AppBranchVO {
//   /** 分支ID */
//   id?: number

//   /** 关联应用标识（必填） */
//   appKey: string

//   /** 分支标识（必填） */
//   branchId: string

//   /** 分支名称 */
//   branchName?: string

//   /** 是否主分支 (0否 1是) */
//   isMain?: number

//   /** 入口地址 */
//   url?: string

//   /** 可见性 (0公开 1私有) */
//   visibility?: number

//   /** 开发人员列表(私有分支) */
//   developers?: string[]

//   /** 状态 */
//   status?: number

//   /** 备注 */
//   remark?: string

//   /** 显示顺序 */
//   sort?: number

//   /** 创建时间 */
//   createTime?: string

//   /** 更新时间 */
//   updateTime?: string

//   /** 创建者 */
//   createBy?: string

//   /** 更新者 */
//   updateBy?: string

//   /** 创建用户 */
//   createUser?: User

//   /** 更新用户 */
//   updateUser?: User
// }

// /** 分支列表查询结果（含应用信息） */
// export interface AppBranchListVO extends AppBranchVO {
//   /** 应用名称 */
//   appName?: string
// }

// // 类型别名保持兼容
// export type App = AppVO
// export type AppBranch = AppBranchVO

// // ============ 以下为原有类型定义，用于其他功能 ============

// export type QiankunAppInfo = AppVO & QiankunAppExt;

// export type QiankunAppExt = {
//   // 是否开启严格样式隔离模式
//   strictStyleIsolation: BooleanEnum;
//   // 是否开启实验性样式隔离模式
//   experimentalStyleIsolation: BooleanEnum;
// };

// export type MicroAppInfo = AppVO & MicroAppExt;

// export type MicroAppExt = {
//   /** 是否使用内联script: 0-否 1-是 */
//   inline: BooleanEnum;
//   /** 卸载时是否强制删除缓存资源: 0-否 1-是 */
//   destroy: BooleanEnum;
//   /** 禁用样式隔离 */
//   disableScopecss: BooleanEnum;
//   /** 禁用js沙箱: 0-否 1-是 */
//   disableSandbox: BooleanEnum;
//   /** 是否开启ssr模式: 0-否 1-是 */
//   ssr: BooleanEnum;
//   /** 是否开启keep-alive模式: 0-否 1-是 */
//   keepAlive: BooleanEnum;
//   /** 是否开启shadowDOM: 0-否 1-是 */
//   shadowDom: BooleanEnum;
//   /** 是否开启iframe沙箱: 0-否 1-是 */
//   iframe: BooleanEnum;
// };

// export type AppScript = {
//   id: number;
//   appId: number;
//   /** 微应用框架：1-MicroApps 2-QianKun */
//   appFrame: AppFrameEnum;
//   url: string;
// };

// export type AppData = {
//   /** 自增主键 */
//   id: number;
//   /** 名称 */
//   name: string;
//   /** 标识 */
//   sign: string;
//   /** 支持读取的微前端框架： 1-MicroApp 2-Qiankun" */
//   // supportReadFrame: AppFrameEnum[];
//   /** 支持写入的微前端框架： 1-MicroApp 2-Qiankun" */
//   supportWriteFrame: AppFrameEnum[];
//   /** 状态: 0-正常 1-禁用 */
//   status: StatusEnum;
//   /** 备注 */
//   remark: string;
//   /** 显示顺序 */
//   sort: number;
// } & BaseEntity;

// export type AppMethod = {
//   /** 自增主键 */
//   id: number;
//   /** 名称 */
//   name: string;
//   /** 标识 */
//   sign: string;
//   /** 类型: 0-系统方法 1-Http请求 */
//   type: AppMethodTypeEnum;
//   /** 是否异步：0-否 1-是 */
//   async: BooleanEnum;
//   /** Http请求地址 */
//   httpUrl?: string;
//   /** Http请求方式： 0-get 1-post */
//   httpMethod: Nullable<AppHttpMethodEnum>;
//   /** 是否携带token：0-否 1-是 */
//   withToken: Nullable<BooleanEnum>;
//   /** 状态: 0-正常 1-禁用 */
//   status: StatusEnum;
//   /** 备注 */
//   remark: string;
//   /** 显示顺序 */
//   sort: number;
// } & BaseEntity;

// export type AppDataSubscription = AppData & {
//   permission: number[];
// };

// export type AppMethodSubscription = AppMethod;

// export type HttpRequestParam = {
//   paths: Array<string | number>;
//   data: Recordable;
//   params: Recordable;
// };

// // export type TokenAcquisition = {
// //   /** 自增主键 */
// //   id: number;
// //   /** 名称 */
// //   name: string;
// //   /** 请求地址 */
// //   url: string;
// //   /** 请求方式：0-GET 1-POST */
// //   method: AppHttpMethodEnum;
// //   /** 客户端ID */
// //   clientId: string;
// //   /** 缓存键名 */
// //   cacheKey: string;
// //   /** 请求返回对应字段 */
// //   responseKey: string;
// //   /** 对应请求地址前缀 */
// //   requestPrefix: string;
// //   /** 状态: 0-正常 1-禁用 */
// //   status: StatusEnum;
// //   /** 备注 */
// //   remark: string;
// //   /** 显示顺序 */
// //   sort: number;
// // } & BaseEntity;