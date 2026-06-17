<template>
  <div :class="style.inkTemplate">
    <div :class="style.resumeContainer">
      <!-- 头部区域 -->
      <header :class="style.header">
        <!-- 头像 -->
        <div v-if="resume.basic?.photo" :class="style.photoSection">
          <img :class="style.photo" :src="resume.basic.photo" :alt="resume.basic.name" />
        </div>

        <!-- 头部信息 -->
        <div :class="style.headerInfo">
          <!-- 姓名和求职意向 -->
          <div :class="style.nameSection">
            <h1 :class="style.name">{{ resume.basic?.name || "姓名" }}</h1>
            <span v-if="resume.position" :class="style.position">{{ resume.position }}</span>
          </div>

          <!-- 联系信息 -->
          <div :class="style.contactInfo">
            <div v-if="resume.basic?.age" :class="style.contactItem">{{ resume.basic.age }}岁</div>
            <div v-if="resume.contact?.phone" :class="style.contactItem">
              {{ resume.contact.phone }}
            </div>
            <div v-if="resume.basic?.location" :class="style.contactItem">
              {{ resume.basic.location }}
            </div>
            <div v-if="resume.contact?.email" :class="style.contactItem">
              {{ resume.contact.email }}
            </div>
            <div v-if="resume.basic?.education" :class="style.contactItem">
              {{ resume.basic.education }}
            </div>
          </div>

          <!-- 个人简介 -->
          <div v-if="resume.summary" :class="style.summary">
            {{ resume.summary }}
          </div>
        </div>
      </header>

      <!-- 主体内容：左右分栏 -->
      <div :class="style.contentGrid">
        <!-- 左侧栏 -->
        <div :class="style.leftColumn">
          <!-- 专业技能 -->
          <section v-if="resume.skills" :class="style.section">
            <h2 :class="style.sectionTitle">专业技能</h2>

            <!-- 分类技能 -->
            <div v-if="resume.skills.categories" :class="style.skillsList">
              <div v-for="category in resume.skills.categories" :key="category.name">
                <div :class="style.skillCategory">{{ category.name }}</div>
                <div :class="style.skillItems">
                  <span v-for="item in category.items" :key="item" :class="style.skillTag">
                    {{ item }}
                  </span>
                </div>
              </div>
            </div>

            <!-- 列表技能 -->
            <div v-else-if="resume.skills.list" :class="style.skillsList">
              <div v-for="skill in resume.skills.list" :key="skill" :class="style.skillItem">
                {{ skill }}
              </div>
            </div>
          </section>

          <!-- 语言能力 -->
          <section v-if="resume.languages && resume.languages.length" :class="style.section">
            <h2 :class="style.sectionTitle">语言能力</h2>
            <div :class="style.languageList">
              <div
                v-for="lang in resume.languages"
                :key="lang.language"
                :class="style.languageItem"
              >
                {{ lang.language }}（{{ lang.proficiency }}）
              </div>
            </div>
          </section>

          <!-- 荣誉奖项 -->
          <section v-if="resume.awards && resume.awards.length" :class="style.section">
            <h2 :class="style.sectionTitle">荣誉奖项</h2>
            <div :class="style.awardsList">
              <div v-for="(award, index) in resume.awards" :key="index" :class="style.awardItem">
                <div :class="style.awardTitle">{{ award.name }}</div>
                <div v-if="award.date">{{ award.date }}</div>
              </div>
            </div>
          </section>

          <!-- 证书 -->
          <section v-if="resume.certificates && resume.certificates.length" :class="style.section">
            <h2 :class="style.sectionTitle">证书资质</h2>
            <div :class="style.awardsList">
              <div
                v-for="(cert, index) in resume.certificates"
                :key="index"
                :class="style.awardItem"
              >
                <div :class="style.awardTitle">{{ cert.name }}</div>
                <div v-if="cert.issuer">{{ cert.issuer }}</div>
                <div v-if="cert.date">{{ cert.date }}</div>
              </div>
            </div>
          </section>
        </div>

        <!-- 右侧栏 -->
        <div :class="style.rightColumn">
          <!-- 工作经历 -->
          <section v-if="resume.experience && resume.experience.length" :class="style.section">
            <h2 :class="style.sectionTitle">实习经历</h2>
            <div v-for="(exp, index) in resume.experience" :key="index" :class="style.itemBlock">
              <div :class="style.itemHeader">
                <div :class="style.itemInfo">
                  <div :class="style.itemTitle">{{ exp.company }}</div>
                  <div v-if="exp.position" :class="style.itemSubtitle">{{ exp.position }}</div>
                </div>
                <div :class="style.itemDate">{{ exp.startDate }}~{{ exp.endDate || "至今" }}</div>
              </div>
              <div v-if="exp.description" :class="style.itemContent">
                <ul v-if="Array.isArray(exp.description)" :class="style.descriptionList">
                  <li
                    v-for="(desc, i) in formatDescription(exp.description)"
                    :key="i"
                    :class="style.descriptionItem"
                  >
                    {{ desc }}
                  </li>
                </ul>
                <div v-else>{{ exp.description }}</div>
              </div>
            </div>
          </section>

          <!-- 项目经历 -->
          <section v-if="resume.projects && resume.projects.length" :class="style.section">
            <h2 :class="style.sectionTitle">项目经历</h2>
            <div v-for="(project, index) in resume.projects" :key="index" :class="style.itemBlock">
              <div :class="style.itemHeader">
                <div :class="style.itemInfo">
                  <div :class="style.itemTitle">{{ project.name }}</div>
                  <div v-if="project.role" :class="style.itemSubtitle">{{ project.role }}</div>
                </div>
                <div v-if="project.startDate" :class="style.itemDate">
                  {{ project.startDate }}~{{ project.endDate || "至今" }}
                </div>
              </div>
              <div v-if="project.description" :class="style.itemContent">
                <ul v-if="Array.isArray(project.description)" :class="style.descriptionList">
                  <li
                    v-for="(desc, i) in formatDescription(project.description)"
                    :key="i"
                    :class="style.descriptionItem"
                  >
                    {{ desc }}
                  </li>
                </ul>
                <div v-else>{{ project.description }}</div>
              </div>
              <div
                v-if="project.technologies && project.technologies.length"
                :class="style.techTags"
              >
                <span v-for="tech in project.technologies" :key="tech" :class="style.techTag">
                  {{ tech }}
                </span>
              </div>
            </div>
          </section>

          <!-- 教育背景 -->
          <section v-if="resume.education && resume.education.length" :class="style.section">
            <h2 :class="style.sectionTitle">教育背景</h2>
            <div v-for="(edu, index) in resume.education" :key="index" :class="style.itemBlock">
              <div :class="style.itemHeader">
                <div :class="style.educationItem">
                  <div :class="style.schoolName">{{ edu.school }}</div>
                  <div :class="style.degree">
                    {{ edu.degree }}{{ edu.major ? ` · ${edu.major}` : "" }}
                  </div>
                </div>
                <div :class="style.itemDate">{{ edu.startDate }}~{{ edu.endDate || "至今" }}</div>
              </div>
              <div v-if="edu.gpa" :class="style.itemContent">
                <div>GPA: {{ edu.gpa }}</div>
              </div>
            </div>
          </section>

          <!-- 自我介绍 -->
          <section v-if="resume.summary && !isInHeader" :class="style.section">
            <h2 :class="style.sectionTitle">自我介绍</h2>
            <div :class="style.itemContent">
              {{ resume.summary }}
            </div>
          </section>

          <!-- 自定义部分 -->
          <template v-if="resume.custom && resume.custom.length">
            <section
              v-for="(custom, index) in resume.custom"
              :key="`custom-${index}`"
              :class="style.section"
            >
              <h2 :class="style.sectionTitle">{{ custom.title }}</h2>
              <div :class="style.customSection">
                <div :class="style.customContent">{{ custom.content }}</div>
              </div>
            </section>
          </template>
        </div>
      </div>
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

// 检查summary是否在header中显示
const isInHeader = computed(() => true);

// 格式化数组描述
const formatDescription = (desc: string | string[]): string[] => {
  return Array.isArray(desc) ? desc : [desc];
};
</script>
