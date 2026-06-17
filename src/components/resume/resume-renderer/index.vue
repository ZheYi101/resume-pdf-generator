<template>
  <div :class="style.resumeRenderer">
    <!-- 模板信息显示（可选） -->
    <!-- <div :class="style.templateInfo" v-if="templateMeta">
      <span>当前模板：{{ templateMeta.name }}</span>
    </div> -->

    <!-- 渲染选中的模板 -->
    <Suspense @resolve="isLoading = false" @reject="(err: Error) => (loadError = err)">
      <template #default>
        <component :is="currentTemplate" :data="data" :scale="scale" />
      </template>

      <template #fallback>
        <div :class="style.loadingPlaceholder">
          <div :class="style.loadingSpinner"></div>
          <p>加载模板中...</p>
        </div>
      </template>
    </Suspense>

    <!-- 错误提示 -->
    <div v-if="loadError" :class="style.errorMessage">
      <p>❌ 模板加载失败</p>
      <p :class="style.errorDetail">{{ loadError.message }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, ref } from "vue";

import type { ResumeConfig } from "@/resumeMigrationPackage/types/resume-schema";

import type { TemplateId } from "../template-registry";
import style from "./index.module.scss";

interface Props {
  data: ResumeConfig;
  templateId?: TemplateId;
  scale?: number;
}

const props = withDefaults(defineProps<Props>(), {
  templateId: "modern",
  scale: 1
});

// 动态加载模板组件
const templateComponents = {
  modern: defineAsyncComponent(() => import("../templates/modern-template/index.vue")),
  classic: defineAsyncComponent(() => import("../templates/classic-template/index.vue")),
  ink: defineAsyncComponent(() => import("../templates/InkTemplate/index.vue"))
  // 方便后续添加新模板：
  // creative: defineAsyncComponent(() => import('../templates/CreativeTemplate/index.vue')),
};

const currentTemplate = computed(() => {
  const component = templateComponents[props.templateId as keyof typeof templateComponents];
  if (!component) {
    console.warn(`Template "${props.templateId}" not found, using default template`);
    return templateComponents.modern;
  }
  return component;
});

const isLoading = ref(true);
const loadError = ref<Error | null>(null);
</script>
