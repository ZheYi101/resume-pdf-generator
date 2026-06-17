import type { ResumeConfig } from "@/resumeMigrationPackage/types/resume-schema";

/**
 * 模板组件的Props接口
 * 所有模板组件都必须实现这个接口
 */
export interface TemplateProps {
  data: ResumeConfig;
  scale?: number; // 缩放比例，用于预览
}

/**
 * 模板配置接口
 */
export interface TemplateConfig {
  // A4 尺寸（像素）
  width: number;
  height: number;
  // 默认字体
  fontFamily: string;
  // 主题色
  primaryColor: string;
  // 辅助色
  secondaryColor: string;
}

/**
 * 默认的 A4 尺寸配置
 */
export const A4_SIZE = {
  width: 794, // A4宽度（像素，96DPI）
  height: 1123 // A4高度（像素，96DPI）
} as const;

/**
 * 基础模板配置
 */
export const BASE_TEMPLATE_CONFIG: TemplateConfig = {
  width: A4_SIZE.width,
  height: A4_SIZE.height,
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  primaryColor: "#333333",
  secondaryColor: "#666666"
};
