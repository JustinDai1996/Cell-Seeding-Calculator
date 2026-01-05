
export type CultureMode = 'single' | 'mix';

export enum RatioType {
  ONE_TO_ONE = '1:1',
  THREE_TO_ONE = '3:1',
  TEN_TO_ONE = '10:1',
  FIFTY_TO_ONE = '50:1',
  CUSTOM = 'Custom'
}

export interface PremixData {
  id: string;
  name: string;
  mode: CultureMode;
  targetCellsPerWell: number;
  volumePerWell: number;
  numberOfWells: number;
  ratioType: RatioType;
  customRatioA: number;
  customRatioB: number;
}

export interface CalculationResult {
  totalVolume: number;
  requiredVolumeA: number;
  requiredVolumeB: number;
  requiredMedium: number;
  isConcentrationLow: boolean;
}
