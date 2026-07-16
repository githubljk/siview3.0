# 菜单图标选择器 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 把 `MenuFormModal.vue` 图标字段从 NInput 文本框改为 NSelect 下拉,从 `@vicons/antd` 选择图标(含预览+搜索),值仍是图标名字符串,编辑时回显。

**Architecture:** 新增 `icons.ts` 用 `import.meta.glob` 构建时收集 `@vicons/antd/es/*.js` 全部图标名生成 NSelect 选项;`MenuFormModal.vue` 用 NSelect 替换 NInput,选项 `render-label` 按需动态 import 单个图标组件渲染预览(带缓存);`formValue.icon` 仍是字符串,类型/接口/侧边栏渲染链路不变。

**Tech Stack:** Vue 3 (setup script) + Naive UI (`NSelect`/`NIcon`) + Vite `import.meta.glob` + `@vicons/antd`

## Global Constraints

- 图标库固定为 `@vicons/antd`(v0.13.0,已安装),不混用 ionicons5
- 图标值存储为图标名字符串(如 `AppstoreOutlined`),与现有 `loadIcon(name)` 解析逻辑一致
- `Menu.icon: string` 类型不变,`createMenu`/`updateMenu`/`getMenuDetail` 接口不变
- 不新增菜单列表图标列、不抽独立 IconSelect 组件(避免过度抽象)
- Vue API `h`/`defineAsyncComponent`/`Component`/`reactive`/`ref`/`computed`/`watch` 由 `unplugin-auto-import` 自动导入,无需显式 import
- 不主动执行 `git commit`(用户偏好)
- 中文注释,删除多余注释

---

## File Structure

| 文件 | 操作 | 职责 |
|------|------|------|
| `src/views/system/menu/icons.ts` | 新建 | 构建时收集 @vicons/antd 图标名,导出 `antdIconNames` + `antdIconOptions` |
| `src/views/system/menu/MenuFormModal.vue` | 修改 | 图标字段 NInput -> NSelect;新增 `renderIconLabel` |

---

### Task 1: 新建 icons.ts 图标名列表模块

**Files:**
- Create: `src/views/system/menu/icons.ts`

**Interfaces:**
- Produces:
  - `antdIconNames: string[]` - 字母序图标名列表
  - `antdIconOptions: SelectOption[]` - NSelect 选项,`label`/`value` 均为图标名

- [ ] **Step 1: 创建 icons.ts**

新建 `src/views/system/menu/icons.ts`,完整内容:

```ts
import type { SelectOption } from 'naive-ui'

/**
 * @vicons/antd 图标名列表
 *
 * 使用 import.meta.glob 在构建时收集 @vicons/antd/es 目录下所有图标文件名,
 * 运行时零开销(仅收集路径,不打包组件源码)。
 * 文件名(去扩展名)即图标组件的导出名,与 utils/icon.ts 的 loadIcon 查找逻辑一致。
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

- [ ] **Step 2: 类型检查**

运行:
```bash
cd /Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center && npx vue-tsc --noEmit 2>&1 | grep -iE "icons\.ts|menu/icons" | head -20
```
预期: 无错误输出。

- [ ] **Step 3: 验证 glob 解析**

在 `icons.ts` 末尾临时加一行调试(验证后删除):
```ts
// DEBUG: 验证后删除
console.log('antdIconNames count:', antdIconNames.length, antdIconNames.slice(0, 3))
```

运行开发服务器,在浏览器控制台确认输出类似:
```
antdIconNames count: 791 ['AccountBookFilled', 'AccountBookOutlined', ...]
```

确认后删除调试行。

> 注:若不便于启动浏览器,可跳过此步,以 Task 2 端到端验证为准。

---

### Task 2: MenuFormModal 图标字段改为 NSelect

**Files:**
- Modify: `src/views/system/menu/MenuFormModal.vue`

**Interfaces:**
- Consumes:
  - `antdIconOptions` from `./icons` (Task 1)
  - Naive UI `NSelect`(已导入,行 160)、`NIcon`(需新增导入)
- Produces: 表单图标字段为 NSelect,值仍为图标名字符串

- [ ] **Step 1: 模板替换 - NInput -> NSelect**

在 `src/views/system/menu/MenuFormModal.vue` 找到图标 NGridItem(约 125-132 行)。

修改前:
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

修改后:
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

- [ ] **Step 2: 修改 naive-ui 导入 - 新增 NIcon**

找到 `<script setup lang="ts">` 的 naive-ui 导入(行 160):

```ts
import { NForm, NFormItem, NInput, NSelect, NInputNumber, NGrid, NGridItem, NRadioGroup, NRadio } from 'naive-ui'
```

在 `NIcon` 加入导入列表(`NIcon` 用于 render-label 图标预览):

```ts
import { NForm, NFormItem, NInput, NSelect, NInputNumber, NGrid, NGridItem, NRadioGroup, NRadio, NIcon } from 'naive-ui'
```

- [ ] **Step 3: 新增 icons.ts 导入**

在 `<script setup lang="ts">` 块中,找到 `import { AppKeyEnum } from '@/enums'`(行 165)之后,新增一行:

```ts
import { AppKeyEnum } from '@/enums'
import { antdIconOptions } from './icons'
```

- [ ] **Step 4: 新增 renderIconLabel 函数与图标组件缓存**

在 `<script setup lang="ts">` 块中,找到 `const props = defineProps<Props>()`(约行 179)之前,新增图标组件加载缓存与 render-label 函数:

```ts
// ============================================
// 图标选择器:按需动态加载图标组件用于选项预览
// ============================================

/** 图标组件缓存,避免重复动态 import */
const iconCompCache = new Map<string, Component>()

/**
 * 按图标名动态加载 @vicons/antd 单个组件
 * Vite 会为每个图标生成独立 chunk,懒加载;不打包整个 791 组件包
 * @param name 图标名(如 AppstoreOutlined)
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
 */
function renderIconLabel(option: { label?: string | number; value?: string | number }) {
  const name = option.value as string
  return [
    h(
      NIcon,
      { size: 16, style: 'vertical-align: middle; margin-right: 6px;' },
      {
        default: () =>
          h(
            defineAsyncComponent({
              loader: () => loadIconComp(name),
              delay: 0,
            })
          ),
      }
    ),
    option.label as string,
  ]
}
```

> 说明:`h`/`defineAsyncComponent`/`Component` 由 `unplugin-auto-import` 自动导入(已在 `typings/auto-import.d.ts` 声明),无需显式 import。

- [ ] **Step 5: 类型检查**

运行:
```bash
cd /Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center && npx vue-tsc --noEmit 2>&1 | grep -iE "MenuFormModal|renderIconLabel|loadIconComp|antdIconOptions" | head -20
```
预期: 无错误输出。

- [ ] **Step 6: 端到端验证**

启动开发服务器,进入系统管理 -> 菜单管理页,验证:

1. **新增菜单**:点击「新增菜单」,弹窗中「图标」字段为下拉选择器(不是文本框)
2. **搜索**:在图标下拉中输入 "Appstore",能筛出 `AppstoreOutlined` 等选项
3. **选项预览**:每个选项左侧显示对应图标(NIcon),右侧显示图标名
4. **选中**:选中一个图标,下拉关闭,`formValue.icon` 为图标名;提交成功
5. **清空**:点击下拉的 clear 按钮,图标值清空
6. **编辑回显**:点击某菜单的「编辑」,弹窗中「图标」字段回显当前已选图标(NSelect 选中态,显示图标名)
7. **侧边栏渲染**:提交后刷新,侧边栏对应菜单图标正常显示(loadIcon 链路未改,应正常)
8. **历史数据**:若编辑一个已有非 antd 图标名的菜单,NSelect 显示为空(可接受,需重新选择)

---

## Self-Review

**Spec coverage:**
- ✅ 图标字段改为 NSelect 下拉 - Task 2 Step 1
- ✅ 从 @vicons/antd 选择 - Task 1 (glob) + Task 2 (options)
- ✅ 选项支持名称搜索 - Task 2 (`filterable`)
- ✅ 选项图标预览 - Task 2 Step 4 (`renderIconLabel`)
- ✅ 值为图标名字符串 - Task 1 (value=name) + 不改类型/接口
- ✅ 编辑回显 - Task 2 Step 1 (`v-model:value="formValue.icon"`,NSelect 自动选中)
- ✅ 按需动态 import 不打包整个包 - Task 2 Step 4 (`loadIconComp` + cache)
- ✅ 中文注释 - 全文
- ✅ 不主动 commit - 全局约束

**Placeholder scan:** 无 TBD/TODO,所有步骤含完整代码。

**Type consistency:**
- `antdIconOptions: SelectOption[]` - Task 1 定义,Task 2 使用 ✓
- `renderIconLabel(option)` - Task 2 Step 4 定义,Task 2 Step 1 模板使用 ✓
- `loadIconComp(name)` - Task 2 Step 4 定义,`renderIconLabel` 内使用 ✓
