import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '高性价比保险指南',
  description: '用最少的保费、时间和试错成本，换回极端时刻最靠谱的家庭兜底——不卖保险、不推具体产品，只给配置优先级、成本锚点、避坑清单与 AI 审合同 Prompt',
  base: '/HowToInsureBetter/',
  cleanUrls: true,
  lastUpdated: true,
  srcExclude: ['AGENTS.md'],
  rewrites: {
    'README.md': 'index.md',
  },
  themeConfig: {
    siteTitle: '高性价比保险指南',
    nav: [
      { text: '总纲首页', link: '/' },
      { text: '选品实操', link: '/guides/how-to-pick' },
      { text: '保险购买渠道与优缺', link: '/guides/buying-channels' },
      { text: '国家/个人兜底必备', link: '/guides/01-national-medical' },
      { text: '商业险必需品', link: '/guides/05-million-medical' },
      { text: '进阶与投资', link: '/guides/07-term-life' },
    ],
    sidebar: [
      {
        text: '总览',
        items: [
          { text: '配置总纲与速查总表', link: '/' },
          { text: '怎么挑出具体那一款（实操）', link: '/guides/how-to-pick' },
          { text: '保险购买渠道与优缺', link: '/guides/buying-channels' },
        ],
      },
      {
        text: '国家/个人兜底必备（P0 / P0.5）',
        items: [
          { text: '01 国家医保', link: '/guides/01-national-medical' },
          { text: '02 地方惠民保', link: '/guides/02-huiminbao' },
          { text: '03 家庭应急备用金', link: '/guides/03-emergency-fund' },
          { text: '04 公司内部商业险（团险）', link: '/guides/04-company-insurance' },
        ],
      },
      {
        text: '商业险必需品（P1）',
        items: [
          { text: '05 百万医疗险', link: '/guides/05-million-medical' },
          { text: '06 综合意外险', link: '/guides/06-accident' },
        ],
      },
      {
        text: '商业险奢侈品（P2 / P3）',
        items: [
          { text: '07 定期寿险', link: '/guides/07-term-life' },
          { text: '08 重疾险', link: '/guides/08-critical-illness' },
        ],
      },
      {
        text: '长期低风险投资与税务安排（P4）',
        items: [
          { text: '09 分红储蓄险', link: '/guides/09-dividend-savings' },
          { text: '10 香港保险', link: '/guides/10-hk-insurance' },
          { text: '11 税优健康险', link: '/guides/11-tax-advantaged-insurance' },
          { text: '12 个人养老金', link: '/guides/12-personal-pension' },
        ],
      },
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索指南',
            buttonAriaLabel: '搜索指南',
          },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清空搜索',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/tomczhang/HowToInsureBetter' },
    ],
    outline: {
      level: 2,
      label: '本页目录',
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    lastUpdated: {
      text: '最后更新',
    },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
    darkModeSwitchLabel: '外观',
    footer: {
      message: '主业程序员的纯经验分享 · 不卖保险、不推具体产品',
      copyright: 'HowToInsureBetter · CC BY 4.0',
    },
  },
})
