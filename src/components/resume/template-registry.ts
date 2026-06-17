/**
 * 模板注册表
 * 所有模板都需要在这里注册
 */

export interface TemplateMetadata {
  id: string;
  name: string;
  description: string;
  preview: string; // 预览图路径
  author?: string;
  tags?: string[];
}

export const TEMPLATE_REGISTRY: Record<string, TemplateMetadata> = {
  modern: {
    id: "modern",
    name: "现代简约",
    description: "简洁现代的设计风格，适合互联网、设计类岗位",
    preview: "/templates/modern-preview.png",
    tags: ["现代", "简约", "前端", "设计"]
  },
  classic: {
    id: "classic",
    name: "经典商务",
    description: "传统商务风格，蓝色标题，适合大多数岗位",
    preview: "/templates/classic-preview.png",
    tags: ["经典", "商务", "通用"]
  },
  ink: {
    id: "ink",
    name: "水墨风",
    description: "中国风水墨画风格，褐色调，适合传统行业和文化类岗位",
    preview: "/templates/ink-preview.png",
    tags: ["中国风", "水墨", "文化", "传统"]
  }
  // 方便后续添加新模板
  // creative: {
  //   id: 'creative',
  //   name: '创意设计',
  //   description: '富有创意的设计风格',
  //   preview: '/templates/creative-preview.png',
  //   tags: ['创意', '设计', '个性'],
  // },
};

export type TemplateId = keyof typeof TEMPLATE_REGISTRY;

export const DEFAULT_TEMPLATE: TemplateId = "modern";

/**
 * 获取所有可用模板列表
 */
export function getAllTemplates(): TemplateMetadata[] {
  return Object.values(TEMPLATE_REGISTRY);
}

/**
 * 根据ID获取模板信息
 */
export function getTemplateById(id: string): TemplateMetadata | undefined {
  return TEMPLATE_REGISTRY[id];
}
