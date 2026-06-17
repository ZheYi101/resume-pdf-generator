import type { ResumeConfig } from "@/resumeMigrationPackage/types/resume-schema";

export const parseResumeJson = (source: string): ResumeConfig => {
  let parsed: unknown;

  try {
    parsed = JSON.parse(source);
  } catch (error) {
    throw new Error(error instanceof Error ? `JSON 解析失败：${error.message}` : "JSON 解析失败");
  }

  assertResumeConfig(parsed);
  return parsed;
};

export const assertResumeConfig: (value: unknown) => asserts value is ResumeConfig = (value) => {
  if (!isRecord(value) || !isRecord(value.resume)) {
    throw new Error("JSON 顶层必须包含 resume 对象");
  }

  const { resume } = value;

  if (!isRecord(resume.meta)) {
    throw new Error("resume.meta 缺失或格式不正确");
  }

  if (!isRecord(resume.basic) || typeof resume.basic.name !== "string") {
    throw new Error("resume.basic.name 缺失或格式不正确");
  }

  if (!isRecord(resume.contact)) {
    throw new Error("resume.contact 缺失或格式不正确");
  }

  if (!Array.isArray(resume.education)) {
    throw new Error("resume.education 必须是数组");
  }

  if (!Array.isArray(resume.experience)) {
    throw new Error("resume.experience 必须是数组");
  }
};

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null && !Array.isArray(value);
};
