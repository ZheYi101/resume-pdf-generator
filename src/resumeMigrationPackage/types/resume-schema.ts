/**
 * AI 友好的简历配置格式
 * 这个格式设计用于 AI 生成和人类阅读
 */

export interface ResumeSchema {
  /** 简历元数据 */
  meta: {
    /** 模板名称 */
    templateName: string;
    /** 版本号 */
    version: string;
    /** 创建时间 */
    createdAt?: string;
  };

  /** 基本信息 */
  basic: {
    /** 姓名 */
    name: string;
    /** 年龄 */
    age?: number;
    /** 学历 */
    education?: string;
    /** 所在城市 */
    location?: string;
    /** 照片 Base64 或 URL */
    photo?: string;
  };

  /** 联系方式 */
  contact: {
    /** 手机号 */
    phone?: string;
    /** 邮箱 */
    email?: string;
    /** 博客 */
    blog?: {
      url: string;
      description?: string;
    };
    /** GitHub */
    github?: {
      url: string;
      description?: string;
    };
    /** 其他链接 */
    links?: Array<{
      label: string;
      url: string;
    }>;
  };

  /** 目标职位 */
  position?: string;

  /** 个人简介/自我评价 */
  summary?: string;

  /** 教育经历 */
  education: Array<{
    /** 学校名称 */
    school: string;
    /** 专业 */
    major: string;
    /** 学历（本科/硕士/博士） */
    degree: string;
    /** 开始时间 */
    startDate: string;
    /** 结束时间 */
    endDate: string;
    /** 描述 */
    description?: string;
    /** GPA */
    gpa?: string;
  }>;

  /** 工作经历 */
  experience: Array<{
    /** 公司名称 */
    company: string;
    /** 职位 */
    position: string;
    /** 开始时间 */
    startDate: string;
    /** 结束时间 */
    endDate: string;
    /** 工作描述（支持数组） */
    description: string | string[];
    /** 技术栈 */
    technologies?: string[];
  }>;

  /** 项目经历 */
  projects?: Array<{
    /** 项目名称 */
    name: string;
    /** 角色 */
    role?: string;
    /** 开始时间 */
    startDate?: string;
    /** 结束时间 */
    endDate?: string;
    /** 项目描述 */
    description: string | string[];
    /** 技术栈 */
    technologies?: string[];
    /** 项目链接 */
    link?: string;
  }>;

  /** 技能 */
  skills?: {
    /** 技能分类 */
    categories?: Array<{
      name: string;
      items: string[];
    }>;
    /** 或者简单列表 */
    list?: string[];
  };

  /** 奖项/荣誉 */
  awards?: Array<{
    /** 奖项名称 */
    name: string;
    /** 获奖时间 */
    date?: string;
    /** 颁发机构 */
    issuer?: string;
    /** 描述 */
    description?: string;
  }>;

  /** 证书 */
  certificates?: Array<{
    /** 证书名称 */
    name: string;
    /** 获取时间 */
    date?: string;
    /** 颁发机构 */
    issuer?: string;
  }>;

  /** 语言能力 */
  languages?: Array<{
    /** 语言 */
    language: string;
    /** 熟练程度 */
    proficiency: string;
  }>;

  /** 其他自定义部分 */
  custom?: Array<{
    /** 部分标题 */
    title: string;
    /** 内容 */
    content: string | string[];
  }>;
}

/**
 * 样式配置（可选，用于自定义颜色等）
 */
export interface ResumeStyleConfig {
  /** 主题色 */
  primaryColor?: string;
  /** 强调色 */
  accentColor?: string;
  /** 字体大小 */
  fontSize?: {
    name?: number;
    title?: number;
    content?: number;
  };
}

/**
 * 完整的简历配置
 */
export interface ResumeConfig {
  resume: ResumeSchema;
  style?: ResumeStyleConfig;
}
