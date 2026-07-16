# 菜单图标选择器 - 设计文档

## 背景与目标

在 `MenuFormModal.vue` 菜单表单弹窗中,把当前「图标」字段从普通 `NInput` 文本框升级为可视化图标选择器(`NSelect` 下拉),从 `@vicons/antd` 图标库选择图标。选中后保存为图标名字符串(如 `AppstoreOutlined`)给后端;编辑菜单时回显当前已选图标。

### 当前状态

- `MenuFormModal.vue:126-132` - 图标字段是 `NInput`,用户手动输入图标名字符串
- `Menu.icon: string` 字段已存在(类型定义 `typings/type/system/menu.ts` + 表单 + 后端接口 `src/api/system/menu.ts`)
- `utils/icon.ts` 已有 `loadIcon(name)` - 按 name 动态 `import('@vicons/antd')` / `import('@vicons/ionicons5')` 找组件,返回 `renderIcon` 渲染函数
- `store/modules/asyncRoute.ts:176` 菜单加载时 `menu.iconComp = await loadIcon(menu.icon)` - 已有"图标字符串 -> 图标组件"解析链路(用于侧边栏渲染)
- `@vicons/antd` 已安装(v0.13.0),包结构:每个图标独立文件 `es/<Name>.js`,顶层 `es/index.js` 统一 `export { default as <Name> }`
- 菜单列表 `index.vue` 当前无图标列

### 目标

1. 表单「图标」字段改为 `NSelect` 下拉,展示 `@vicons/antd` 全部图标
2. 选项支持名称搜索 + 图标预览
3. 选中值仍是图标名字符串,后端接口/类型不变
4. 编辑菜单时回显当前已选图标(NSelect 自动选中对应 option)

## 范围与非目标

**范围**:
- 新增图标名列表模块
- 修改 `MenuFormModal.vue` 图标字段为 NSelect

**非目标**:
- 不新增菜单列表图标列(用户未要求)
- 不修改 `loadIcon` / `asyncRoute.loadIcons` 渲染链路(已可用)
- 不修改 Menu 类型 / 后端接口(字段不变)
- 不抽独立 IconSelect 组件(当前仅此处使用,避免过度抽象;后续若有复用场景再抽)

## 架构设计

### 数据流

```
[构建时] import.meta.glob('@vicons/antd/es/*.js')
    │
    ▼
[icons.ts] 导出 antdIconNames + antdIconOptions
    │
    ▼
[MenuFormModal.vue] NSelect :options="antdIconOptions"
    │ v-model:value="formValue.icon" (图标名字符串)
    ▼
[提交] createMenu/updateMenu (icon 字段不变)
    │
    ▼
[侧边栏渲染] loadIcon(menu.icon) -> 动态 import antd 组件 (已存在,无需改)
```

### 模块划分

```
src/views/system/menu/
├── icons.ts                    # 新增:构建时收集 @vicons/antd 图标名
├── MenuFormModal.vue           # 修改:图标字段 NInput -> NSelect
└── index.vue                   # 不变
```

## 详细设计

### 1. 图标名列表模块

文件:`src/views/system/menu/icons.ts`

```ts
import type { SelectOption } from 'naive-ui'

/**
 * @vicons/antd 图标名列表
 *
 * 使用 import.meta.glob 在构建时收集 @vicons/antd/es 目录下所有图标文件名,
 * 运行时零开销。文件名(去扩展名)即图标组件的导出名。
 */
const iconModules = import.meta.glob('@vicons/antd/es/*.js')

/** @vicons/antd 全部图标名(字母序) */
export const antdIconNames: string[] = Object.keys(iconModules)
  .map(path => path.split('/').pop()!.replace(/\.js$/, ''))
  .filter(Boolean)
  .sort()

/** NSelect 选项:label 与 value 均为图标名 */
export const antdIconOptions: SelectOption[] = antdIconNames.map(name => ({
  label: name,
  value: name,
}))
```

**关键点**:
- `import.meta.glob` 是 Vite 原生能力,构建时分析,不打包组件源码(仅收集路径)
- 匹配 `@vicons/antd/es/*.js`(791 个图标文件)
- 文件名即导出名(`AccountBookOutlined.js` -> `AccountBookOutlined`),与 `loadIcon` 中 `(await import('@vicons/antd'))[name]` 查找逻辑一致

### 2. MenuFormModal 图标字段改造

文件:`src/views/system/menu/MenuFormModal.vue`

#### 2.1 模板修改

将原 `NInput`(126-132 行):

```vue
<NGridItem>
  <NFormItem label="图标">
    <NInput
      v-model:value="formValue.icon"
      placeholder="请输入图标"
    />
  </NFormItem>
</NGridItem>
```

替换为 `NSelect`:

```vue
<NGridItem>
  <NFormItem label="图标">
    <NSelect
      v-model:value="formValue.icon"
      :options="antdIconOptions"
      :render-label="renderIconLabel"
      filterable
      clearable
      placeholder="选择图标"
    />
  </NFormItem>
</NGridItem>
```

#### 2.2 script 修改

新增导入与 `render-label`。NSelect 选项渲染图标预览时,采用**按需动态 import 单个组件**的方式(避免 `import * as` 把整个 791 组件包打进 chunk):

```ts
import { NSelect, NIcon } from 'naive-ui'
import { h, defineAsyncComponent } from 'vue'
import { antdIconOptions } from './icons'

/** 图标组件缓存,避免重复动态 import */
const iconCompCache = new Map<string, Component>()

/**
 * 按图标名动态加载 @vicons/antd 单个组件,带缓存
 */
async function loadIconComp(name: string): Promise<Component | undefined> {
  if (iconCompCache.has(name)) return iconCompCache.get(name)
  try {
    const mod = await import(`@vicons/antd/es/${name}.js`)
    const Comp = mod.default
    if (Comp) iconCompCache.set(name, Comp)
    return Comp
  } catch {
    return undefined
  }
}

/**
 * NSelect 选项渲染:图标预览 + 名称
 * 选项 value 为图标名,按需动态加载组件渲染
 */
function renderIconLabel(option: { label?: string | number; value?: string | number }) {
  const name = option.value as string
  return [
    h(NIcon, { size: 16, style: 'vertical-align: middle; margin-right: 6px;' }, {
      default: () => h(defineAsyncComponent({
        loader: () => loadIconComp(name),
        delay: 0,
      })),
    }),
    option.label as string,
  ]
}
```

**说明**:
- `import.meta.glob` 仅收集文件路径,不打包组件源码
- 选项渲染时按需 `import('@vicons/antd/es/<name>.js')`,Vite 会为每个图标生成独立 chunk,懒加载
- `iconCompCache` 避免重复 import 同一组件
- `defineAsyncComponent` 包装使 NIcon 在组件加载完成前不报错(显示空)

#### 2.3 编辑回显

`loadMenuData` 中 `Object.assign(formValue, data)` 后,`formValue.icon` 已是图标名;NSelect 的 `v-model:value="formValue.icon"` 会自动选中 value 匹配的 option。无需额外处理。

#### 2.4 新增模式默认值

`resetForm` 中 `icon: ''` 保持不变(空字符串表示未选,NSelect 显示 placeholder)。

### 3. 类型与接口

- `Menu.icon: string` 类型不变
- `createMenu` / `updateMenu` / `getMenuDetail` 接口不变
- 无需修改 `typings/type/system/menu.ts`

## 边界情况

1. **历史数据中存在非 antd 图标名**:若数据库已有 `ionicons5` 的图标名(如 `HomeOutline`),NSelect 找不到对应 option,value 会显示为空。但 `loadIcon` 仍能解析(它查两个包)。**处理**:NSelect 配 `tag` 模式不可行(会允许自由输入)。改为:若 `formValue.icon` 非空但不在 antd 列表中,NSelect 显示为空,用户需重新选择。可接受(历史数据迁移场景,非主流程)。
2. **791 个选项性能**:NSelect 默认无虚拟滚动,但 Naive UI 的 NSelect 内置虚拟滚动(通过 `virtual-scroll` prop,默认开启)。791 项无性能问题。
3. **`import.meta.glob` 路径匹配**:需确保 Vite 能解析 `@vicons/antd/es/*.js`。`@vicons/antd` 的 `package.json` `module` 字段指向 `es/index.js`,Vite 会解析到 `es/` 目录。`import.meta.glob` 的路径需用相对于 node_modules 的完整路径 `@vicons/antd/es/*.js`。

## 测试要点

1. **新增菜单**:图标字段为 NSelect,可搜索,选中后 `formValue.icon` 为图标名
2. **编辑菜单**:打开编辑弹窗,图标字段回显当前已选图标(NSelect 选中态)
3. **选项渲染**:每个选项左侧显示图标预览,右侧显示名称
4. **搜索**:输入 "Appstore" 能筛出 `AppstoreOutlined` 等
5. **清空**:点 clearable 清空按钮,`formValue.icon` 变为 null/空
6. **提交**:提交数据 `icon` 字段为图标名字符串(与原 NInput 一致)
7. **侧边栏渲染**:提交后菜单图标在侧边栏正常显示(loadIcon 链路未改)
8. **类型检查**:`vue-tsc --noEmit` 通过

## 影响范围

- 新增文件:`src/views/system/menu/icons.ts`
- 修改文件:`src/views/system/menu/MenuFormModal.vue`
- 不影响:Menu 类型、菜单 API、菜单列表 `index.vue`、`loadIcon`、`asyncRoute.loadIcons`、侧边栏渲染
