export enum DeviceType {
  PHONE = 'PHONE',
  TABLET = 'TABLET',
  LAPTOP = 'LAPTOP',
  DESKTOP = 'DESKTOP',
}

export enum DeviceCondition {
  WORKING_WITH_ISSUES = 'WORKING_WITH_ISSUES',
  NOT_TURNING_ON = 'NOT_TURNING_ON',
  CRACKED_SCREEN = 'CRACKED_SCREEN',
  WATER_DAMAGE = 'WATER_DAMAGE',
  BATTERY_ISSUE = 'BATTERY_ISSUE',
  OTHER = 'OTHER',
}

export interface DeviceSpecs {
  screenSize?: string;
  processor?: string;
  ram?: string;
  storage?: string;
  battery?: string;
  os?: string;
  [key: string]: string | undefined;
}

export interface DeviceModel {
  id: string;
  brand: string;
  model: string;
  type: DeviceType;
  releaseYear: number;
  specs: DeviceSpecs;
  imageUrl?: string;
  isActive: boolean;
}
