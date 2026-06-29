<template>
  <div class="user-list-container">
    <!-- 工具栏 -->
    <NCard class="toolbar-card">
      <NSpace align="center" :size="16">
        <NInput
          v-model:value="searchForm.userName"
          placeholder="搜索用户名..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NInput
          v-model:value="searchForm.nickName"
          placeholder="搜索昵称..."
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
          @input="handleSearchInput"
        />
        <NSelect
          v-model:value="searchForm.status"
          :options="statusFilterOptions"
          placeholder="全部状态"
          style="width: 140px"
          clearable
          @update:value="handleSearch"
        />
        <NButton type="primary" @click="handleSearch">搜索</NButton>
        <NButton @click="handleReset">重置</NButton>
        <NButton type="primary" @click="openAddModal">新增用户</NButton>
        <NPopconfirm @positive-click="handleBatchDelete">
          <template #default> 确定批量删除选中的用户吗？ </template>
          <template #trigger>
            <NButton type="error" :disabled="selectedRowKeys.length === 0">批量删除</NButton>
          </template>
        </NPopconfirm>
      </NSpace>
    </NCard>

    <!-- 用户列表 -->
    <NCard class="table-card">
      <NSpin :show="loading">
        <NDataTable
          :columns="columns"
          :data="tableData"
          :row-key="(row: User) => row.id"
          v-model:checked-row-keys="selectedRowKeys"
          :bordered="false"
          :scroll-x="1400"
          :height="500"
        />
      </NSpin>

      <div class="pagination">
        <NPagination
          v-model:page="pageNum"
          v-model:page-size="pageSize"
          :page-count="Math.ceil(total / pageSize)"
          :page-sizes="[10, 20, 50, 100]"
          show-size-picker
          @update:page="handlePageChange"
          @update:page-size="handlePageSizeChange"
        />
      </div>
    </NCard>

    <!-- 用户表单弹窗 -->
    <UserFormModal
      v-model:visible="showModal"
      :mode="modalMode"
      :initial-data="modalInitialData"
      @submit="handleModalSubmit"
    />

    <!-- 角色分配弹窗 -->
    <UserRoleAssignModal
      v-model:visible="showRoleModal"
      :user-name="roleAssignUserName"
      @submit="handleRoleModalSubmit"
    />
  </div>
</template>

<script setup lang="ts">
import {
  NCard,
  NButton,
  NSpace,
  NDataTable,
  NTag,
  NPopconfirm,
  NSpin,
  NInput,
  NSelect,
  NPagination,
  type SelectOption,
  type DataTableColumn,
} from "naive-ui";
import UserFormModal from "./UserFormModal.vue";
import UserRoleAssignModal from "./UserRoleAssignModal.vue";
import { getUserPage, deleteUser, deleteUserBatch } from "@/api/system/user";
import type { User } from "/#/type/system/user";
import { debounce } from "lodash-es";

const loading = ref(false);
const tableData = ref<User[]>([]);
const selectedRowKeys = ref<number[]>([]);
const total = ref(0);
const pageNum = ref(1);
const pageSize = ref(10);

const showModal = ref(false);
const modalMode = ref<"add" | "edit">("add");
const modalInitialData = ref<User>();

/** 角色分配弹窗状态 */
const showRoleModal = ref(false);
const roleAssignUserName = ref("");

// 搜索表单类型定义
interface SearchForm {
  userName: string;
  nickName: string;
  status: number | null;
  deptId: number | null;
}

const searchForm = reactive<SearchForm>({
  userName: "",
  nickName: "",
  status: null,
  deptId: null,
});

/**
 * 状态选项（用于搜索过滤器）
 */
const statusFilterOptions: SelectOption[] = [
  { label: "全部状态", value: null as unknown as number },
  { label: "正常", value: 0 },
  { label: "停用", value: 1 },
];

/**
 * 获取状态标签类型
 */
function getStatusTagType(status: number): "success" | "error" {
  return status === 0 ? "success" : "error";
}

/**
 * 获取性别文本
 */
function getSexText(sex: number): string {
  const sexMap: Record<number, string> = { 0: "男", 1: "女", 2: "未知" };
  return sexMap[sex] || "未知";
}

/**
 * 格式化时间
 */
function formatTime(time?: number): string {
  if (!time) return "-";
  return new Date(time).toLocaleString();
}

/**
 * 获取状态文本
 */
function getStatusText(status: number): string {
  return status === 0 ? "正常" : "停用";
}

/**
 * 用户表格列配置
 */
const columns: DataTableColumn<User>[] = [
  { type: "selection" },
  { title: "用户名", key: "userName", width: 120 },
  { title: "昵称", key: "nickName", width: 120 },
  {
    title: "性别",
    key: "sex",
    width: 80,
    render: (row: User) => getSexText(Number(row.sex)),
  },
  { title: "手机号", key: "phoneNumber", width: 130 },
  { title: "邮箱", key: "email", width: 180 },
  {
    title: "状态",
    key: "status",
    width: 80,
    render: (row: User) =>
      h(
        NTag,
        {
          type: getStatusTagType(row.status),
          size: "small",
        },
        { default: () => getStatusText(row.status) },
      ),
  },
  { title: "部门ID", key: "deptId", width: 100 },
  {
    title: "创建时间",
    key: "createTime",
    width: 160,
    render: (row: User) => formatTime(row.createTime as number),
  },
  {
    title: "操作",
    key: "actions",
    width: 240,
    fixed: "right" as const,
    render: (row: User) =>
      h(
        NSpace,
        { size: "small" },
        {
          default: () => [
            h(
              NButton,
              {
                size: "small",
                quaternary: true,
                onClick: () => openEditModal(row.userName),
              },
              { default: () => "编辑" },
            ),
            h(
              NButton,
              {
                size: "small",
                quaternary: true,
                onClick: () => openRoleAssignModal(row.userName),
              },
              { default: () => "角色" },
            ),
            h(
              NPopconfirm,
              {
                onPositiveClick: () => handleDelete(row.userName),
              },
              {
                trigger: () =>
                  h(NButton, { size: "small", quaternary: true }, { default: () => "删除" }),
                default: () => "确定删除该用户吗?",
              },
            ),
          ],
        },
      ),
  },
];

/**
 * 加载用户列表
 */
async function loadData() {
  loading.value = true;
  try {
    if (pageNum.value && pageSize.value) {
      // 构建查询参数，过滤掉 null 值
      const queryParams: Partial<User> = {
        userName: searchForm.userName || undefined,
        nickName: searchForm.nickName || undefined,
        status: searchForm.status !== null ? searchForm.status : undefined,
        deptId: searchForm.deptId !== null ? searchForm.deptId : undefined,
      };
      const { data } = await getUserPage(queryParams, {
        pageNum: pageNum.value,
        pageSize: pageSize.value,
      });
      tableData.value = data?.list || [];
      total.value = data?.total || 0;
    }
  } catch (error) {
    console.error("加载用户数据失败:", error);
    window.$message?.error("加载用户数据失败");
    tableData.value = [];
    total.value = 0;
  } finally {
    loading.value = false;
  }
}

/**
 * 初始化分页参数
 */

function initPageInfo() {
  pageNum.value = 1;
  pageSize.value = 10;
}

/**
 * 处理搜索输入（带防抖）
 */
const handleSearchInput = debounce(() => {
  initPageInfo();
  loadData();
}, 500);

/**
 * 处理搜索
 */
function handleSearch() {
  initPageInfo();
  loadData();
}

/**
 * 处理重置
 */
function handleReset() {
  searchForm.userName = "";
  searchForm.nickName = "";
  searchForm.status = null as unknown as number;
  searchForm.deptId = null as unknown as number;
  initPageInfo();
  loadData();
}

/**
 * 打开添加用户弹窗
 */
function openAddModal() {
  modalMode.value = "add";
  modalInitialData.value = undefined;
  showModal.value = true;
}

/**
 * 打开编辑用户弹窗
 */
function openEditModal(userName?: string) {
  if (!userName) return;
  modalMode.value = "edit";
  modalInitialData.value = { userName } as User;
  showModal.value = true;
}

/**
 * 打开角色分配弹窗
 */
function openRoleAssignModal(userName?: string) {
  if (!userName) return;
  roleAssignUserName.value = userName;
  showRoleModal.value = true;
}

/**
 * 处理弹窗提交
 */
function handleModalSubmit(success: boolean) {
  if (success) {
    loadData();
  }
}

/**
 * 处理角色分配弹窗提交
 */
function handleRoleModalSubmit(success: boolean) {
  if (success) {
    loadData();
  }
}

/**
 * 处理删除
 */
async function handleDelete(userName?: string) {
  if (!userName) return;
  try {
    await deleteUser(userName);
    window.$message?.success("删除成功");
    loadData();
  } catch (error) {
    console.error("删除失败:", error);
    window.$message?.error("删除失败");
  }
}

/**
 * 处理批量删除
 */
async function handleBatchDelete() {
  if (selectedRowKeys.value.length === 0) {
    window.$message?.warning("请选择要删除的用户");
    return;
  }
  try {
    const userNames = selectedRowKeys.value
      .map((key) => {
        const user = tableData.value.find((u) => u.id === key);
        return user?.userName;
      })
      .filter(Boolean) as string[];
    await deleteUserBatch(userNames);
    window.$message?.success("批量删除成功");
    selectedRowKeys.value = [];
    loadData();
  } catch (error) {
    console.error("批量删除失败:", error);
    window.$message?.error("批量删除失败");
  }
}

/**
 * 处理页码变化
 */
function handlePageChange(page: number) {
  pageNum.value = page;
  loadData();
}

/**
 * 处理每页条数变化
 */
function handlePageSizeChange(size: number) {
  pageSize.value = size;
  pageNum.value = 1;
  loadData();
}

onMounted(() => {
  loadData();
});
</script>
<style scoped>
.user-list-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.toolbar-card {
  background: var(--sv-card-bg);
  border: 1px solid var(--sv-card-border);
}

.table-card {
  background: var(--sv-card-bg);
  border: 1px solid var(--sv-card-border);
}

.pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
