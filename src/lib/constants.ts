// 疾病分类映射 - 英文缩写到中文名称
export const DISEASE_MAP: Record<string, string> = {
  'AMD': '年龄相关性黄斑变性',
  'CNV': '脉络膜新生血管',
  'CSR': '中心性浆液性视网膜脉络膜病变',
  'DME': '糖尿病性黄斑水肿',
  'DR': '糖尿病视网膜病变',
  'DRUSEN': '玻璃膜疣',
  'MH': '黄斑孔',
  'NORMAL': '正常眼底',
};

// 获取疾病中文名称
export function getDiseaseName(code: string): string {
  return DISEASE_MAP[code] || code;
}

// 性别选项
export const GENDER_OPTIONS = [
  { value: '', label: '请选择' },
  { value: '男', label: '男' },
  { value: '女', label: '女' },
];

// 颜色映射
export const DISEASE_COLORS: Record<string, string> = {
  AMD: 'bg-red-100 text-red-800 border-red-200',
  CNV: 'bg-orange-100 text-orange-800 border-orange-200',
  CSR: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  DME: 'bg-green-100 text-green-800 border-green-200',
  DR: 'bg-blue-100 text-blue-800 border-blue-200',
  DRUSEN: 'bg-purple-100 text-purple-800 border-purple-200',
  MH: 'bg-pink-100 text-pink-800 border-pink-200',
  NORMAL: 'bg-emerald-100 text-emerald-800 border-emerald-200',
};
