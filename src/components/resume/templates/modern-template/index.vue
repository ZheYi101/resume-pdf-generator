<template>
  <div
    :class="style.modernTemplate"
    :style="{ transform: `scale(${scale})`, transformOrigin: 'top left' }"
  >
    <div :class="style.resumeContainer">
      <!-- 头部：基本信息 -->
      <header :class="style.resumeHeader">
        <div :class="style.headerLeft">
          <div :class="style.nameWrapper">
            <h1 :class="style.name" :style="{ color: styleConfig.primaryColor }">
              {{ resume.basic.name }}
            </h1>
            <div v-if="resume.position" :class="style.position">
              {{ resume.position }}
            </div>
          </div>
          <div :class="style.basicInfo">
            <span v-if="resume.basic.age">{{ resume.basic.age }}岁</span>
            <span v-if="resume.basic.education">{{ resume.basic.education }}</span>
            <span v-if="resume.basic.location">{{ resume.basic.location }}</span>
          </div>
        </div>
        <div v-if="resume.basic.photo" :class="style.headerRight">
          <img :src="resume.basic.photo" alt="照片" :class="style.photo" />
        </div>
      </header>

      <!-- 联系方式 -->
      <section :class="[style.section, style.contactSection]">
        <div :class="style.contactItems">
          <div v-if="resume.contact.phone" :class="style.contactItem">
            <span :class="style.icon">📱</span>
            <span>{{ resume.contact.phone }}</span>
          </div>
          <div v-if="resume.contact.email" :class="style.contactItem">
            <span :class="style.icon">✉️</span>
            <span>{{ resume.contact.email }}</span>
          </div>
          <div v-if="resume.contact.github" :class="style.contactItem">
            <span :class="style.icon">🔗</span>
            <a :href="resume.contact.github.url" target="_blank">
              {{ resume.contact.github.description || "GitHub" }}
            </a>
          </div>
          <div v-if="resume.contact.blog" :class="style.contactItem">
            <span :class="style.icon">📝</span>
            <a :href="resume.contact.blog.url" target="_blank">
              {{ resume.contact.blog.description || "博客" }}
            </a>
          </div>
        </div>
      </section>

      <!-- 个人简介 -->
      <section v-if="resume.summary" :class="style.section">
        <h2 :class="style.sectionTitle" :style="{ color: styleConfig.primaryColor }">个人简介</h2>
        <p :class="[style.summaryText, getDiffClass(resume.summary)]">{{ stripDiffToken(resume.summary) }}</p>
      </section>

      <!-- 教育经历 -->
      <section v-if="resume.education.length" :class="style.section">
        <h2 :class="style.sectionTitle" :style="{ color: styleConfig.primaryColor }">教育经历</h2>
        <div v-for="(edu, index) in resume.education" :key="index" :class="style.itemBlock">
          <div :class="style.itemHeader">
            <div :class="style.itemTitle">
              <strong>{{ edu.school }}</strong>
              <span :class="style.separator">·</span>
              <span>{{ edu.degree }}</span>
              <span :class="style.separator">·</span>
              <span>{{ edu.major }}</span>
            </div>
            <div :class="style.itemDate">{{ edu.startDate }} - {{ edu.endDate }}</div>
          </div>
          <div v-if="edu.gpa" :class="style.itemDetail">GPA: {{ edu.gpa }}</div>
          <div v-if="edu.description" :class="style.itemDetail">{{ edu.description }}</div>
        </div>
      </section>

      <!-- 工作经历 -->
      <section v-if="resume.experience.length" :class="style.section">
        <h2 :class="style.sectionTitle" :style="{ color: styleConfig.primaryColor }">工作经历</h2>
        <div v-for="(exp, index) in resume.experience" :key="index" :class="style.itemBlock">
          <div :class="style.itemHeader">
            <div :class="style.itemTitle">
              <strong>{{ exp.company }}</strong>
              <span :class="style.separator">·</span>
              <span>{{ exp.position }}</span>
            </div>
            <div :class="style.itemDate">{{ exp.startDate }} - {{ exp.endDate }}</div>
          </div>
          <ul :class="style.itemList">
            <li v-for="(desc, idx) in formatDescription(exp.description)" :key="idx">
              {{ desc }}
            </li>
          </ul>
          <div v-if="exp.technologies?.length" :class="style.techTags">
            <span v-for="tech in exp.technologies" :key="tech" :class="style.techTag">
              {{ tech }}
            </span>
          </div>
        </div>
      </section>

      <!-- 项目经历 -->
      <section v-if="resume.projects?.length" :class="style.section">
        <h2 :class="style.sectionTitle" :style="{ color: styleConfig.primaryColor }">项目经历</h2>
        <div v-for="(project, index) in resume.projects" :key="index" :class="style.itemBlock">
          <div :class="style.itemHeader">
            <div :class="style.itemTitle">
              <strong>{{ project.name }}</strong>
              <span v-if="project.role" :class="style.separator">·</span>
              <span v-if="project.role">{{ project.role }}</span>
            </div>
            <div v-if="project.startDate && project.endDate" :class="style.itemDate">
              {{ project.startDate }} - {{ project.endDate }}
            </div>
          </div>
          <ul :class="style.itemList">
            <li v-for="(desc, idx) in formatDescription(project.description)" :key="idx">
              <span :class="getDiffClass(desc)">{{ stripDiffToken(desc) }}</span>
            </li>
          </ul>
          <div v-if="project.technologies?.length" :class="style.techTags">
            <span v-for="tech in project.technologies" :key="tech" :class="style.techTag">
              {{ tech }}
            </span>
          </div>
        </div>
      </section>

      <!-- 技能 -->
      <section v-if="resume.skills" :class="style.section">
        <h2 :class="style.sectionTitle" :style="{ color: styleConfig.primaryColor }">专业技能</h2>
        <div v-if="resume.skills.categories" :class="style.skillsCategories">
          <div
            v-for="(category, index) in resume.skills.categories"
            :key="index"
            :class="style.skillCategory"
          >
            <strong>{{ category.name }}：</strong>
            <span>
              <template v-for="(skill, skillIndex) in category.items" :key="`${skill}-${skillIndex}`">
                <span :class="getDiffClass(skill)">{{ stripDiffToken(skill) }}</span>
                <span v-if="skillIndex < category.items.length - 1">、</span>
              </template>
            </span>
          </div>
        </div>
        <div v-else-if="resume.skills.list" :class="style.skillsList">
          {{ resume.skills.list.join(" · ") }}
        </div>
      </section>

      <!-- 奖项荣誉 -->
      <section v-if="resume.awards?.length" :class="style.section">
        <h2 :class="style.sectionTitle" :style="{ color: styleConfig.primaryColor }">奖项荣誉</h2>
        <div v-for="(award, index) in resume.awards" :key="index" :class="style.itemBlockCompact">
          <div :class="style.itemHeader">
            <div :class="style.itemTitle">
              <strong>{{ award.name }}</strong>
              <span v-if="award.issuer" :class="style.separator">·</span>
              <span v-if="award.issuer">{{ award.issuer }}</span>
            </div>
            <div v-if="award.date" :class="style.itemDate">{{ award.date }}</div>
          </div>
          <div v-if="award.description" :class="style.itemDetail">{{ award.description }}</div>
        </div>
      </section>

      <!-- 证书 -->
      <section v-if="resume.certificates?.length" :class="style.section">
        <h2 :class="style.sectionTitle" :style="{ color: styleConfig.primaryColor }">专业证书</h2>
        <div :class="style.certificatesList">
          <div
            v-for="(cert, index) in resume.certificates"
            :key="index"
            :class="style.certificateItem"
          >
            <strong>{{ cert.name }}</strong>
            <span v-if="cert.issuer" :class="style.separator">·</span>
            <span v-if="cert.issuer">{{ cert.issuer }}</span>
            <span v-if="cert.date" :class="style.separator">·</span>
            <span v-if="cert.date">{{ cert.date }}</span>
          </div>
        </div>
      </section>

      <!-- 语言能力 -->
      <section v-if="resume.languages?.length" :class="style.section">
        <h2 :class="style.sectionTitle" :style="{ color: styleConfig.primaryColor }">语言能力</h2>
        <div :class="style.languagesList">
          <span v-for="(lang, index) in resume.languages" :key="index" :class="style.languageItem">
            {{ lang.language }}（{{ lang.proficiency }}）
          </span>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

import type { TemplateProps } from "../../template-types";
import style from "./index.module.scss";

const props = withDefaults(defineProps<TemplateProps>(), {
  scale: 1
});

const resume = computed(() => props.data.resume);

const DIFF_TOKEN = /^\[\[(MOD|DEL)\]\]\s*/;

const parseDiffKind = (text?: string | null) => {
  if (!text) {
    return null;
  }

  const match = text.match(DIFF_TOKEN);
  return match?.[1] || null;
};

const stripDiffToken = (text?: string | null) => {
  if (!text) {
    return "";
  }

  return text.replace(DIFF_TOKEN, "");
};

const getDiffClass = (text?: string | null) => {
  const kind = parseDiffKind(text);

  if (kind === "MOD") {
    return style.diffModified;
  }

  if (kind === "DEL") {
    return style.diffDeleted;
  }

  return "";
};

// 格式化数组描述
const formatDescription = (desc: string | string[]): string[] => {
  return Array.isArray(desc) ? desc : [desc];
};

// 样式配置
const styleConfig = computed(() => ({
  primaryColor: props.data.style?.primaryColor || "#2563eb",
  accentColor: props.data.style?.accentColor || "#64748b"
}));
</script>
