<template>
  <main class="page-shell">
    <section class="hero-panel">
      <div>
        <p class="eyebrow">JSON Resume to PDF</p>
        <h1>导入 JSON，生成可下载的中文简历 PDF</h1>
        <p class="hero-copy">
          纯前端运行，不上传数据。支持文件导入、粘贴 JSON、模板切换、预览缩放和 A4 PDF 导出。
        </p>
      </div>

      <div class="hero-actions">
        <label class="file-button">
          导入 JSON
          <input type="file" accept="application/json,.json" @change="handleFileChange" />
        </label>
        <button class="ghost-button" type="button" @click="loadExample">载入示例</button>
      </div>
    </section>

    <section class="workspace">
      <aside class="control-panel">
        <div class="panel-block">
          <div class="panel-heading">
            <h2>简历 JSON</h2>
            <button class="text-button" type="button" @click="formatJson">格式化</button>
          </div>
          <textarea
            v-model="jsonText"
            class="json-editor"
            spellcheck="false"
            placeholder="粘贴符合 ResumeConfig 结构的 JSON..."
          />
          <p v-if="statusMessage" :class="['status-message', statusType]">{{ statusMessage }}</p>
          <button class="primary-button wide" type="button" @click="applyJson">应用到预览</button>
        </div>

        <div class="panel-block">
          <h2>模板</h2>
          <div class="template-grid">
            <button
              v-for="template in templates"
              :key="template.id"
              :class="['template-card', { active: selectedTemplate === template.id }]"
              type="button"
              @click="selectedTemplate = template.id as TemplateId"
            >
              <span class="template-name">{{ template.name }}</span>
              <span class="template-desc">{{ template.description }}</span>
            </button>
          </div>
        </div>

        <div class="panel-block">
          <h2>导出</h2>
          <div class="zoom-row">
            <button class="icon-button" type="button" :disabled="currentZoomIndex === 0" @click="zoomOut">
              -
            </button>
            <button class="zoom-value" type="button" @click="resetZoom">
              {{ Math.round(previewScale * 100) }}%
            </button>
            <button
              class="icon-button"
              type="button"
              :disabled="currentZoomIndex === zoomOptions.length - 1"
              @click="zoomIn"
            >
              +
            </button>
          </div>
          <button class="primary-button wide" type="button" :disabled="isExportingPdf" @click="exportToPdf">
            {{ isExportingPdf ? "正在生成 PDF..." : "导出 PDF" }}
          </button>
        </div>
      </aside>

      <section class="preview-panel">
        <div class="preview-toolbar">
          <span>{{ currentTemplateName }}</span>
          <span>{{ resumeData.resume.basic.name || "未命名简历" }}</span>
        </div>
        <div class="preview-canvas">
          <div ref="resumeRef" class="resume-capture">
            <ResumeRenderer :data="resumeData" :template-id="selectedTemplate" :scale="renderScale" />
          </div>
        </div>
      </section>
    </section>
  </main>
</template>

<script setup lang="ts">
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { computed, nextTick, ref } from "vue";

import ResumeRenderer from "@/components/resume/resume-renderer/index.vue";
import type { TemplateId } from "@/components/resume/template-registry";
import { getAllTemplates, getTemplateById } from "@/components/resume/template-registry";
import exampleResume from "@/resumeMigrationPackage/data/resume-example.json";
import type { ResumeConfig } from "@/resumeMigrationPackage/types/resume-schema";
import { parseResumeJson } from "@/utils/resume-json";

const templates = getAllTemplates();
const selectedTemplate = ref<TemplateId>("modern");
const resumeData = ref<ResumeConfig>(exampleResume as ResumeConfig);
const jsonText = ref(JSON.stringify(exampleResume, null, 2));
const statusMessage = ref("已载入示例 JSON，可直接导出 PDF。");
const statusType = ref<"success" | "error">("success");
const resumeRef = ref<HTMLElement | null>(null);
const isExportingPdf = ref(false);

const zoomOptions = [0.5, 0.75, 1, 1.25, 1.5];
const currentZoomIndex = ref(2);
const previewScale = computed(() => zoomOptions[currentZoomIndex.value] ?? 1);
const renderScale = computed(() => (isExportingPdf.value ? 1 : previewScale.value));
const currentTemplateName = computed(() => getTemplateById(selectedTemplate.value)?.name ?? "未知模板");

const setStatus = (message: string, type: "success" | "error") => {
  statusMessage.value = message;
  statusType.value = type;
};

const applyJson = () => {
  try {
    resumeData.value = parseResumeJson(jsonText.value);
    setStatus("JSON 已应用到预览。", "success");
  } catch (error) {
    setStatus(error instanceof Error ? error.message : "JSON 格式不正确", "error");
  }
};

const formatJson = () => {
  try {
    const parsed = JSON.parse(jsonText.value) as unknown;
    jsonText.value = JSON.stringify(parsed, null, 2);
    setStatus("JSON 已格式化。", "success");
  } catch (error) {
    setStatus(error instanceof Error ? `JSON 解析失败：${error.message}` : "JSON 解析失败", "error");
  }
};

const loadExample = () => {
  resumeData.value = exampleResume as ResumeConfig;
  jsonText.value = JSON.stringify(exampleResume, null, 2);
  setStatus("已重新载入示例 JSON。", "success");
};

const handleFileChange = async (event: Event) => {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];

  if (!file) {
    return;
  }

  try {
    const content = await file.text();
    const parsed = parseResumeJson(content);
    jsonText.value = JSON.stringify(parsed, null, 2);
    resumeData.value = parsed;
    setStatus(`已导入 ${file.name}。`, "success");
  } catch (error) {
    setStatus(error instanceof Error ? error.message : "文件导入失败", "error");
  } finally {
    input.value = "";
  }
};

const zoomIn = () => {
  if (currentZoomIndex.value < zoomOptions.length - 1) {
    currentZoomIndex.value++;
  }
};

const zoomOut = () => {
  if (currentZoomIndex.value > 0) {
    currentZoomIndex.value--;
  }
};

const resetZoom = () => {
  currentZoomIndex.value = 2;
};

const exportToPdf = async () => {
  if (!resumeRef.value || isExportingPdf.value) {
    return;
  }

  try {
    isExportingPdf.value = true;
    await nextTick();

    const canvas = await html2canvas(resumeRef.value, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: "#ffffff"
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4"
    });

    const pdfWidth = 210;
    const pdfHeight = 297;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    if (imgHeight > pdfHeight + 1) {
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, pdfWidth, imgHeight);
      heightLeft -= pdfHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, pdfWidth, imgHeight);
        heightLeft -= pdfHeight;
      }
    } else {
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, Math.min(imgHeight, pdfHeight));
    }

    const name = resumeData.value.resume.basic.name || "resume";
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    pdf.save(`${name}_${date}.pdf`);
    setStatus("PDF 已生成并开始下载。", "success");
  } catch (error) {
    console.error("PDF export failed", error);
    setStatus("PDF 导出失败，请检查 JSON 内容或图片跨域地址。", "error");
  } finally {
    isExportingPdf.value = false;
  }
};
</script>

<style scoped lang="scss">
.page-shell {
  min-height: 100vh;
  padding: 28px;
  background:
    radial-gradient(circle at top left, rgba(216, 118, 62, 0.24), transparent 34%),
    linear-gradient(135deg, #f8f1e7 0%, #ebe2d2 52%, #d8e2da 100%);
}

.hero-panel {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  max-width: 1440px;
  margin: 0 auto 20px;
  padding: 28px;
  color: #281b11;
  background: rgba(255, 252, 246, 0.86);
  border: 1px solid rgba(79, 56, 34, 0.14);
  border-radius: 28px;
  box-shadow: 0 24px 70px rgba(71, 48, 22, 0.16);
}

.eyebrow {
  margin: 0 0 10px;
  color: #9a4d22;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

h1 {
  max-width: 760px;
  margin: 0;
  font-size: clamp(32px, 6vw, 68px);
  line-height: 0.98;
  letter-spacing: -0.06em;
}

.hero-copy {
  max-width: 720px;
  margin: 18px 0 0;
  color: #695846;
  font-size: 16px;
  line-height: 1.8;
}

.hero-actions,
.zoom-row,
.preview-toolbar {
  display: flex;
  align-items: center;
  gap: 10px;
}

.workspace {
  display: grid;
  grid-template-columns: minmax(360px, 430px) minmax(0, 1fr);
  gap: 20px;
  max-width: 1440px;
  margin: 0 auto;
}

.control-panel,
.preview-panel {
  min-width: 0;
  background: rgba(255, 252, 246, 0.9);
  border: 1px solid rgba(79, 56, 34, 0.14);
  border-radius: 24px;
  box-shadow: 0 18px 58px rgba(71, 48, 22, 0.12);
}

.control-panel {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 18px;
}

.panel-block {
  padding: 16px;
  background: #fffaf1;
  border: 1px solid #ecdfcf;
  border-radius: 18px;
}

.panel-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

h2 {
  margin: 0 0 12px;
  color: #392719;
  font-size: 17px;
}

.json-editor {
  width: 100%;
  min-height: 320px;
  padding: 14px;
  resize: vertical;
  color: #25312c;
  background: #fffcf7;
  border: 1px solid #ddcab6;
  border-radius: 14px;
  font-family: "Cascadia Code", "Fira Code", monospace;
  font-size: 12px;
  line-height: 1.6;
  outline: none;

  &:focus {
    border-color: #bf6b35;
    box-shadow: 0 0 0 3px rgba(191, 107, 53, 0.14);
  }
}

.status-message {
  margin: 10px 0;
  font-size: 13px;
  line-height: 1.6;

  &.success {
    color: #28774b;
  }

  &.error {
    color: #b92f2f;
  }
}

.primary-button,
.ghost-button,
.file-button,
.text-button,
.icon-button,
.zoom-value,
.template-card {
  cursor: pointer;
  transition:
    transform 0.18s ease,
    border-color 0.18s ease,
    background 0.18s ease,
    box-shadow 0.18s ease;
}

.primary-button,
.file-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 42px;
  padding: 0 18px;
  color: #fffaf1;
  background: #2f4a3f;
  border-radius: 999px;
  font-weight: 800;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    background: #20392f;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.62;
  }
}

.file-button input {
  display: none;
}

.ghost-button,
.text-button,
.icon-button,
.zoom-value {
  color: #4d3827;
  background: #fff8ec;
  border: 1px solid #dac7af;
  border-radius: 999px;
}

.ghost-button {
  min-height: 42px;
  padding: 0 18px;
}

.text-button {
  padding: 6px 12px;
}

.wide {
  width: 100%;
}

.template-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}

.template-card {
  padding: 14px;
  text-align: left;
  background: #fffcf7;
  border: 1px solid #e1d0be;
  border-radius: 16px;

  &.active {
    border-color: #bf6b35;
    box-shadow: 0 0 0 3px rgba(191, 107, 53, 0.14);
  }
}

.template-name,
.template-desc {
  display: block;
}

.template-name {
  color: #342315;
  font-weight: 800;
}

.template-desc {
  margin-top: 5px;
  color: #7a6753;
  font-size: 12px;
  line-height: 1.5;
}

.icon-button {
  width: 34px;
  height: 34px;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.45;
  }
}

.zoom-value {
  min-width: 72px;
  height: 34px;
}

.preview-panel {
  overflow: hidden;
}

.preview-toolbar {
  justify-content: space-between;
  min-height: 58px;
  padding: 0 20px;
  color: #6d5842;
  border-bottom: 1px solid rgba(79, 56, 34, 0.12);
}

.preview-canvas {
  height: calc(100vh - 230px);
  min-height: 680px;
  padding: 28px;
  overflow: auto;
  background:
    linear-gradient(90deg, rgba(80, 61, 42, 0.05) 1px, transparent 1px),
    linear-gradient(rgba(80, 61, 42, 0.05) 1px, transparent 1px),
    #efe6d8;
  background-size: 24px 24px;
}

.resume-capture {
  display: inline-block;
}

@media (max-width: 1100px) {
  .hero-panel,
  .workspace {
    grid-template-columns: 1fr;
  }

  .hero-panel {
    align-items: flex-start;
    flex-direction: column;
  }

  .preview-canvas {
    height: auto;
  }
}

@media (max-width: 720px) {
  .page-shell {
    padding: 14px;
  }

  .hero-panel,
  .control-panel {
    border-radius: 18px;
  }

  .hero-actions {
    width: 100%;
    align-items: stretch;
    flex-direction: column;
  }

  .file-button,
  .ghost-button {
    width: 100%;
  }
}
</style>
