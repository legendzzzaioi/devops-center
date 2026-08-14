/* ============================================
   应用类型定义
   ============================================ */

/**
 * 应用类型
 * - 'link': 链接类型，点击后在新窗口打开 URL
 * - 'dialog': 弹窗类型，点击后显示详情弹窗
 */
export type AppType = 'link' | 'dialog'


/* ============================================
   弹窗相关类型
   ============================================ */

/**
 * 弹窗列表项
 */
export interface DialogItem {
  /** 列表项标签 */
  label: string
  /** 列表项值 */
  value: string
}

/**
 * 弹窗内容配置
 */
export interface DialogContent {
  /** 弹窗标题（可选，不传则使用应用名称） */
  title?: string
  /** 详情列表项 */
  items: DialogItem[]
}


/* ============================================
   应用条目类型
   ============================================ */

/**
 * 认证方式标签
 */
export type AuthTag = 'SSO' | 'LDAP' | 'Password' | 'None'

/**
 * 应用条目
 * 描述一个可访问的应用或服务
 */
export interface AppEntry {
  /** 应用名称 */
  name: string
  /** 应用描述 */
  desc: string
  /** 所属分类 */
  category: string
  /** 图标名称（Iconify 图标名） */
  icon: string
  /** 应用类型：链接或弹窗 */
  type: AppType
  /** 链接地址（type 为 'link' 时必填） */
  url?: string
  /** 弹窗内容配置（type 为 'dialog' 时使用） */
  dialog?: DialogContent
  /** 认证方式标签 */
  tags?: AuthTag[]
}