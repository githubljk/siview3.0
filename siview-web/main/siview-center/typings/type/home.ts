export interface EndpointInfo {
  endpoint: {
    endpointId: number
    remark: string
    endpointName: string
  }
  tagTotal: number
  dataTagTotal: number
  middleTagTotal: number
  countTagTotal: number
}
export interface TagInfo {
  endpointTotal: number | undefined
  modbusTcpEndpointTotal: number
  modbusRtuEndpointTotal: number
  modbusTcpServerEndpointTotal: number
  byEndpointTotal: number
  opcUaEndpointTotal: number
  tagTotal: number
  modbusTageTotal: number
  opcUaTagTotal: number
  byTagTotal: number
  dataTagTotal: number
  middleTagTotal: number
  countTageTotal: number
  endpointInfo?: EndpointInfo[]
}
export interface Project {
  configCount: number //项目中的部署数目
  configuredCount: number //已配置图纸的部署数量
  unConfiguredCount: number //没有配置图纸的部署数量
  deployedCount: number //已经部署运行的配置
  paperCount: number //图纸数量
  projectName: string //项目名
}
export interface Role {
  roleName: string //角色名
  userCount: number //该角色的用户数量
  pageCount: number //该角色的页面数量
}
export interface ProjectInfo {
  projectTotal: number | undefined //项目数量
  paperTotal: number //图纸总数：
  paperUsedTotal: number //角色数量
  usedPercentage: number //图纸使用比例
  projects?: Project[]
  roles?: Role[]
}
export interface UserCount {
  userTotal: number //用户总数
  onlineUserTotal: number //在线用户数
  percentage: number
}
export interface AlarmCount {
  tagCount: number
  ruleCount: number
  dayCount: number
  weekCount: number
  monthCount: number
  dayRegularCount: number
  dayUrgentCount: number
  dayDangerCount: number
  weekRegularCount: number
  weekUrgentCount: number
  weekDangerCount: number
  monthRegularCount: number
  monthUrgentCount: number
  monthDangerCount: number
}
export interface AlarmTotalCount {
  dangerAlarmCount: number
  dateRange: string
  endTime: number
  normalAlarmCount: number
  startTime: number
  warningAlarmCount: number
}
export interface HisChartTag {
  nodeId: number | undefined
  tagKey: string
  xTimes: string[]
  yValues: string[]
}
