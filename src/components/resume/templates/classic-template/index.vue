<template>
  <div
    :class="style.classicTemplate"
    :style="{ transform: `scale(${scale})`, transformOrigin: 'top left' }"
  >
    <div :class="style.resumeContainer">
      <!-- 头部区域 -->
      <div :class="style.headerSection">
        <div :class="style.headerContent">
          <h1 :class="style.name">{{ resume.basic.name }}</h1>
          <div :class="style.basicRow">
            <span v-if="resume.basic.age">{{ resume.basic.age }}岁</span>
            <span v-if="resume.basic.education">{{ resume.basic.education }}</span>
            <span v-if="resume.basic.location">{{ resume.basic.location }}</span>
          </div>
          <div v-if="resume.position" :class="style.positionRow">
            应聘职位：{{ resume.position }}
          </div>
        </div>
        <div v-if="resume.basic.photo" :class="style.headerPhoto">
          <img :src="resume.basic.photo" alt="照片" />
        </div>
      </div>

      <!-- 联系方式 -->
      <section :class="style.section">
        <h2 :class="style.sectionTitle" :style="{ borderColor: styleConfig.primaryColor }">
          <span :style="{ color: styleConfig.primaryColor }">联系方式</span>
        </h2>
        <div :class="style.contactGrid">
          <div v-if="resume.contact.phone" :class="style.contactItem">
            <span :class="style.contactLabel">手机：</span>
            <span>{{ resume.contact.phone }}</span>
          </div>
          <div v-if="resume.contact.email" :class="style.contactItem">
            <span :class="style.contactLabel">邮箱：</span>
            <span>{{ resume.contact.email }}</span>
          </div>
          <div v-if="resume.contact.github" :class="style.contactItem">
            <span :class="style.contactLabel">GitHub：</span>
            <a
              :href="resume.contact.github.url"
              target="_blank"
              :style="{ color: styleConfig.primaryColor }"
            >
              {{ resume.contact.github.description || resume.contact.github.url }}
            </a>
          </div>
          <div v-if="resume.contact.blog" :class="style.contactItem">
            <span :class="style.contactLabel">博客：</span>
            <a
              :href="resume.contact.blog.url"
              target="_blank"
              :style="{ color: styleConfig.primaryColor }"
            >
              {{ resume.contact.blog.description || resume.contact.blog.url }}
            </a>
          </div>
        </div>
      </section>

      <!-- 个人简介 -->
      <section v-if="resume.summary" :class="style.section">
        <h2 :class="style.sectionTitle" :style="{ borderColor: styleConfig.primaryColor }">
          <span :style="{ color: styleConfig.primaryColor }">个人简介</span>
        </h2>
        <div :class="style.contentText">{{ resume.summary }}</div>
      </section>

      <!-- 教育经历 -->
      <section v-if="resume.education.length" :class="style.section">
        <h2 :class="style.sectionTitle" :style="{ borderColor: styleConfig.primaryColor }">
          <span :style="{ color: styleConfig.primaryColor }">教育经历</span>
        </h2>
        <div v-for="(edu, index) in resume.education" :key="index" :class="style.contentItem">
          <div :class="style.itemRow">
            <div :class="style.itemLeft">
              <strong>{{ edu.school }}</strong>
              <span :class="style.divider">|</span>
              <span>{{ edu.major }}</span>
              <span :class="style.divider">|</span>
              <span>{{ edu.degree }}</span>
            </div>
            <div :class="style.itemRight">{{ edu.startDate }} - {{ edu.endDate }}</div>
          </div>
          <div v-if="edu.gpa" :class="style.itemContent">
            <span :class="style.contentLabel">GPA：</span>{{ edu.gpa }}
          </div>
          <div v-if="edu.description" :class="style.itemContent">
            {{ edu.description }}
          </div>
        </div>
      </section>

      <!-- 工作经历 -->
      <section v-if="resume.experience.length" :class="style.section">
        <h2 :class="style.sectionTitle" :style="{ borderColor: styleConfig.primaryColor }">
          <span :style="{ color: styleConfig.primaryColor }">工作经历</span>
        </h2>
        <div v-for="(exp, index) in resume.experience" :key="index" :class="style.contentItem">
          <div :class="style.itemRow">
            <div :class="style.itemLeft">
              <strong>{{ exp.company }}</strong>
              <span :class="style.divider">|</span>
              <span>{{ exp.position }}</span>
            </div>
            <div :class="style.itemRight">{{ exp.startDate }} - {{ exp.endDate }}</div>
          </div>
          <div :class="style.itemContent">
            <ul :class="style.bulletList">
              <li v-for="(desc, idx) in formatDescription(exp.description)" :key="idx">
                {{ desc }}
              </li>
            </ul>
          </div>
          <div v-if="exp.technologies?.length" :class="style.itemContent">
            <span :class="style.contentLabel">技术栈：</span>
            <span>{{ exp.technologies.join("、") }}</span>
          </div>
        </div>
      </section>

      <!-- 项目经历 -->
      <section v-if="resume.projects?.length" :class="style.section">
        <h2 :class="style.sectionTitle" :style="{ borderColor: styleConfig.primaryColor }">
          <span :style="{ color: styleConfig.primaryColor }">项目经历</span>
        </h2>
        <div v-for="(project, index) in resume.projects" :key="index" :class="style.contentItem">
          <div :class="style.itemRow">
            <div :class="style.itemLeft">
              <strong>{{ project.name }}</strong>
              <span v-if="project.role">
                <span :class="style.divider">|</span>
                <span>{{ project.role }}</span>
              </span>
            </div>
            <div v-if="project.startDate && project.endDate" :class="style.itemRight">
              {{ project.startDate }} - {{ project.endDate }}
            </div>
          </div>
          <div :class="style.itemContent">
            <ul :class="style.bulletList">
              <li v-for="(desc, idx) in formatDescription(project.description)" :key="idx">
                {{ desc }}
              </li>
            </ul>
          </div>
          <div v-if="project.technologies?.length" :class="style.itemContent">
            <span :class="style.contentLabel">技术栈：</span>
            <span>{{ project.technologies.join("、") }}</span>
          </div>
        </div>
      </section>

      <!-- 专业技能 -->
      <section v-if="resume.skills" :class="style.section">
        <h2 :class="style.sectionTitle" :style="{ borderColor: styleConfig.primaryColor }">
          <span :style="{ color: styleConfig.primaryColor }">专业技能</span>
        </h2>
        <div v-if="resume.skills.categories" :class="style.contentText">
          <div
            v-for="(category, index) in resume.skills.categories"
            :key="index"
            :class="style.skillRow"
          >
            <span :class="style.contentLabel">{{ category.name }}：</span>
            <span>{{ category.items.join("、") }}</span>
          </div>
        </div>
        <div v-else-if="resume.skills.list" :class="style.contentText">
          {{ resume.skills.list.join("、") }}
        </div>
      </section>

      <!-- 奖项荣誉 -->
      <section v-if="resume.awards?.length" :class="style.section">
        <h2 :class="style.sectionTitle" :style="{ borderColor: styleConfig.primaryColor }">
          <span :style="{ color: styleConfig.primaryColor }">奖项荣誉</span>
        </h2>
        <div v-for="(award, index) in resume.awards" :key="index" :class="style.contentItemCompact">
          <div :class="style.itemRow">
            <div :class="style.itemLeft">
              <strong>{{ award.name }}</strong>
              <span v-if="award.issuer">
                <span :class="style.divider">|</span>
                <span>{{ award.issuer }}</span>
              </span>
            </div>
            <div v-if="award.date" :class="style.itemRight">{{ award.date }}</div>
          </div>
          <div v-if="award.description" :class="style.itemContent">
            {{ award.description }}
          </div>
        </div>
      </section>

      <!-- 专业证书 -->
      <section v-if="resume.certificates?.length" :class="style.section">
        <h2 :class="style.sectionTitle" :style="{ borderColor: styleConfig.primaryColor }">
          <span :style="{ color: styleConfig.primaryColor }">专业证书</span>
        </h2>
        <div :class="style.contentText">
          <div v-for="(cert, index) in resume.certificates" :key="index" :class="style.certItem">
            <strong>{{ cert.name }}</strong>
            <span v-if="cert.issuer"> - {{ cert.issuer }}</span>
            <span v-if="cert.date">（{{ cert.date }}）</span>
          </div>
        </div>
      </section>

      <!-- 语言能力 -->
      <section v-if="resume.languages?.length" :class="style.section">
        <h2 :class="style.sectionTitle" :style="{ borderColor: styleConfig.primaryColor }">
          <span :style="{ color: styleConfig.primaryColor }">语言能力</span>
        </h2>
        <div :class="style.contentText">
          {{ resume.languages.map((l) => `${l.language}（${l.proficiency}）`).join("、") }}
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

// 格式化数组描述
const formatDescription = (desc: string | string[]): string[] => {
  return Array.isArray(desc) ? desc : [desc];
};

// 样式配置 - 经典模板使用蓝色作为主色调
const styleConfig = computed(() => ({
  primaryColor: props.data.style?.primaryColor || "#3491fa",
  accentColor: props.data.style?.accentColor || "#5a6c7d"
}));
</script>
