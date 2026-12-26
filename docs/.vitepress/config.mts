import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/pert3/',
  lang: 'zh-CN',
  title: 'PETS-3 语法考点',
  description: 'PETS-3 英语语法考点精讲：从句、时态、语态、虚拟语气、非谓语动词专题',
  lastUpdated: true,
  cleanUrls: false,
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      {
        text: '从句专题',
        items: [
          { text: '定语从句', link: '/lessons/attributive-clause.html' },
          { text: '宾语从句', link: '/lessons/object-clause.html' },
          { text: '状语从句', link: '/lessons/adverbial-clause.html' }
        ]
      },
      {
        text: '时态与语态',
        items: [
          { text: '十二时态', link: '/lessons/tenses.html' },
          { text: '被动语态', link: '/lessons/passive-voice.html' }
        ]
      },
      {
        text: '语气与非谓语',
        items: [
          { text: '虚拟语气', link: '/lessons/subjunctive.html' },
          { text: '非谓语动词', link: '/lessons/non-finite.html' }
        ]
      }
    ],
    sidebar: [
      {
        text: '从句专题',
        items: [
          { text: '定语从句', link: '/lessons/attributive-clause.html' },
          { text: '宾语从句', link: '/lessons/object-clause.html' },
          { text: '状语从句', link: '/lessons/adverbial-clause.html' }
        ]
      },
      {
        text: '时态与语态',
        items: [
          { text: '十二时态', link: '/lessons/tenses.html' },
          { text: '被动语态', link: '/lessons/passive-voice.html' }
        ]
      },
      {
        text: '语气与非谓语',
        items: [
          { text: '虚拟语气', link: '/lessons/subjunctive.html' },
          { text: '非谓语动词', link: '/lessons/non-finite.html' }
        ]
      }
    ],
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' },
    returnToTopLabel: '回到顶部',
    darkModeSwitchLabel: '外观',
    sidebarMenuLabel: '目录',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: { noResultsText: '无法找到相关结果', resetButtonTitle: '清除查询条件', footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } }
        }
      }
    },
    footer: {
      message: 'PETS-3 英语语法学习资料 · 持续更新',
      copyright: '仅供个人学习使用'
    }
  }
})
