export enum DeployStatusEnum {
  NOT_CONFIGURED = 0,
  NOT_DEPLOYED = 1,
  DEPLOYED = 2,
  FORBIDDEN = 3,
}

export enum IsMainEnum {
  NOT_MAIN = 0,
  IS_MAIN = 1,
}

export enum DeployConfigKeyEnum {
  MAX_PORT = 'max_port',
  MIN_PORT = 'min_port',
}

export enum DeployTypeEnum {
  AUTHORIZED = 1,
  PUBLIC = 2,
  PRIVATE = 3,
}
