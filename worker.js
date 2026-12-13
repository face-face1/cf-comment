const i18n = {
    'zh-CN': {
        'home_title': '评论系统 - 首页',
        'login_title': '管理员登录',
        'password_placeholder': '请输入密码',
        'login_btn': '登录',
        'admin_panel_title': '讨论区管理面板',
        'area_list_title': '已有讨论区列表',
        'create_area_title': '创建新的讨论区',
        'area_name_placeholder': '名称',
        'area_key_placeholder': '唯一标识',
        'area_intro_placeholder': '简介(可选)',
        'create_btn': '创建',
        'report_management_title': '举报管理',
        'loading': '加载中...',
        'load_failed': '评论加载失败，请检查网络后刷新重试',
        'no_areas': '暂无讨论区',
        'area_id': 'ID',
        'area_name': '名称',
        'area_key': 'Key',
        'area_hidden': '隐藏',
        'area_intro': '简介',
        'area_comments': '评论',
        'area_action': '操作',
        'view': '查看',
        'hide': '隐藏',
        'unhide': '取消隐藏',
        'delete': '删除',
        'no_reports': '暂无举报',
        'report_id': 'ID',
        'report_comment_id': '评论ID',
        'report_content': '内容',
        'report_reason': '理由',
        'report_created_at': '创建时间',
        'report_resolved': '已处理',
        'pending': '待处理',
        'resolve_report': '标记已处理',
        'toggle_hide_comment': '隐藏/恢复',
        'delete_confirm': '确认删除该讨论区？此操作不可恢复',
        'notification_input_password': '请输入密码',
        'notification_login_failed': '密码错误',
        'notification_create_success': '创建成功',
        'notification_create_failed': '创建失败',
        'notification_delete_success': '删除成功',
        'notification_delete_failed': '删除失败',
        'notification_toggle_success': '操作成功',
        'notification_toggle_failed': '操作失败',
        'notification_report_success': '举报成功',
        'notification_report_failed': '举报失败',
        'notification_report_resolved': '已标记为处理',
        'notification_comment_hidden_toggle': '评论隐藏状态已切换',
        'notification_comment_submit_failed': '评论提交失败',
        'notification_missing_input': '名称和唯一标识必填',
        'notification_report_missing_reason': '缺少举报理由',
        'notification_comment_missing_content': '评论内容不能为空',
        'notification_unauthorized': '未授权',
        'notification_not_found': '未找到',
        'comment_title': '评论区',
        'comment_placeholder': '支持 **粗体**、`代码`、[链接](https://…)，可回复',
        'submit_comment_btn': '提交评论',
        'comment_tip': '发布后无法删除',
        'no_comments': '暂无评论',
        'reply_btn': '回复',
        'report_comment': '举报',
        'comment_hidden': '此评论已被隐藏',
        'view_comment': '查看',
        'collapse_comment': '收起',
        'language': '语言',
        'theme': '主题',
        'light': '浅色',
        'dark': '深色',
        'like': '点赞',
        'liked': '已点赞',
        'pin': '置顶',
        'unpin': '取消置顶',
        'verification_required': '请先完成人机验证',
        'turnstile_missing': '未配置人机验证站点密钥（TURNSTILE_SITEKEY）',
        'turnstile_failed': '人机验证脚本加载失败，请检查网络后刷新重试',
        'turnstile_error': '人机验证出错，请刷新重试',
        'show_comment_input': '显示评论框'
    },
    'en': {
        'home_title': 'Comment System - Home',
        'login_title': 'Admin Login',
        'password_placeholder': 'Enter password',
        'login_btn': 'Login',
        'admin_panel_title': 'Comment Area Management',
        'area_list_title': 'Existing Comment Areas',
        'create_area_title': 'Create New Comment Area',
        'area_name_placeholder': 'Name',
        'area_key_placeholder': 'Unique Key',
        'area_intro_placeholder': 'Introduction (optional)',
        'create_btn': 'Create',
        'report_management_title': 'Report Management',
        'loading': 'Loading...',
        'load_failed': 'Failed to load comments. Check your network and refresh.',
        'no_areas': 'No comment areas yet',
        'area_id': 'ID',
        'area_name': 'Name',
        'area_key': 'Key',
        'area_hidden': 'Hidden',
        'area_intro': 'Intro',
        'area_comments': 'Comments',
        'area_action': 'Actions',
        'view': 'View',
        'hide': 'Hide',
        'unhide': 'Unhide',
        'delete': 'Delete',
        'no_reports': 'No reports yet',
        'report_id': 'ID',
        'report_comment_id': 'Comment ID',
        'report_content': 'Content',
        'report_reason': 'Reason',
        'report_created_at': 'Created At',
        'report_resolved': 'Resolved',
        'pending': 'Pending',
        'resolve_report': 'Mark as Resolved',
        'toggle_hide_comment': 'Hide/Restore',
        'delete_confirm': 'Confirm delete this comment area? This action cannot be undone',
        'notification_input_password': 'Please enter password',
        'notification_login_failed': 'Incorrect password',
        'notification_create_success': 'Created successfully',
        'notification_create_failed': 'Failed to create',
        'notification_delete_success': 'Deleted successfully',
        'notification_delete_failed': 'Failed to delete',
        'notification_toggle_success': 'Operation successful',
        'notification_toggle_failed': 'Operation failed',
        'notification_report_success': 'Reported successfully',
        'notification_report_failed': 'Failed to report',
        'notification_report_resolved': 'Marked as resolved',
        'notification_comment_hidden_toggle': 'Comment hidden state toggled',
        'notification_comment_submit_failed': 'Failed to submit comment',
        'notification_missing_input': 'Name and key are required',
        'notification_report_missing_reason': 'Missing report reason',
        'notification_comment_missing_content': 'Comment content cannot be empty',
        'notification_unauthorized': 'Unauthorized',
        'notification_not_found': 'Not Found',
        'comment_title': 'Comment Area',
        'comment_placeholder': 'Supports **bold**, `code`, [links](https://…), replies',
        'submit_comment_btn': 'Submit Comment',
        'comment_tip': 'Once posted cannot be deleted',
        'no_comments': 'No comments yet',
        'reply_btn': 'Reply',
        'report_comment': 'Report',
        'comment_hidden': 'This comment has been hidden',
        'view_comment': 'View',
        'collapse_comment': 'Collapse',
        'language': 'Language',
        'theme': 'Theme',
        'light': 'Light',
        'dark': 'Dark',
        'like': 'Like',
        'liked':'Liked',
        'pin': 'Pin',
        'unpin': 'Unpin',
        'verification_required': 'Please complete verification',
        'turnstile_missing': 'Turnstile sitekey (TURNSTILE_SITEKEY) is not configured',
        'turnstile_failed': 'Failed to load the verification script. Check your network and refresh',
        'turnstile_error': 'Verification error, please refresh and retry',
        'show_comment_input': 'Show Comment Input'
    }
  };

  /* ============================================================
   * 共享设计系统 —— 暖纸编辑风
   * 令牌：暖近黑/暖纸白双主题，赤陶-琥珀强调色
   * 字体：Fraunces(展示) + Karla(正文) + JetBrains Mono(数据)
   * ============================================================ */
  const SHARED_CSS = `
  /* ---------- 设计令牌 ---------- */
  :root{
    --bg:#171817;
    --surface:#212220;
    --surface-2:#2b2c29;
    --text:#eceeeb;
    --muted:#9a9d97;
    --faint:#62655f;
    --accent:#eceeeb;
    --accent-soft:rgba(255,255,255,.08);
    --accent-ink:#171817;
    --border:rgba(255,255,255,.08);
    --border-strong:rgba(255,255,255,.2);
    --danger:#d08a7a;
    --danger-soft:rgba(208,138,122,.12);
    --radius-sm:6px;
    --radius:8px;
    --radius-lg:10px;
    --shadow-1:0 1px 3px rgba(0,0,0,.3);
    --shadow-2:0 8px 24px rgba(0,0,0,.4);
    --font-display:-apple-system,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;
    --font-body:-apple-system,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;
    --font-mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
    --ease:cubic-bezier(.16,1,.3,1);
  }
  [data-theme="light"]{
    --bg:#f7f7f5;
    --surface:#efefec;
    --surface-2:#e5e5e1;
    --text:#1f2321;
    --muted:#86898a;
    --faint:#b0b3ae;
    --accent:#1f2321;
    --accent-soft:rgba(0,0,0,.06);
    --accent-ink:#ffffff;
    --border:rgba(0,0,0,.07);
    --border-strong:rgba(0,0,0,.16);
    --danger:#b3543f;
    --danger-soft:rgba(179,84,63,.1);
    --shadow-1:0 1px 3px rgba(0,0,0,.06);
    --shadow-2:0 8px 24px rgba(0,0,0,.12);
  }

  /* ---------- 基础 ---------- */
  *{box-sizing:border-box}
  html{-webkit-text-size-adjust:100%}
  body{
    background:var(--bg); color:var(--text);
    font-family:var(--font-body); font-size:15px; line-height:1.7;
    margin:0; min-height:100vh; letter-spacing:.01em;
  }
  /* 极简底：纯色，无光晕无噪点 */
  .page{position:relative; z-index:1; max-width:720px; margin:0 auto; padding:28px 20px 90px;}
  .page-admin{max-width:900px;}
  .page-embed{max-width:none; padding:16px 16px 48px;}
  a{color:var(--accent); text-decoration:none;}
  a:hover{text-decoration:underline; text-underline-offset:3px;}
  :focus-visible{outline:2px solid var(--accent); outline-offset:2px; border-radius:4px;}
  .hidden{display:none !important;}

  /* ---------- 排版 ---------- */
  .kicker{
    font-family:var(--font-mono); font-size:11px; letter-spacing:.34em; text-transform:uppercase;
    color:var(--muted); display:flex; align-items:center; gap:14px; margin:6px 0 14px;
  }
  .kicker::after{content:""; flex:1; height:1px; background:var(--border);}
  .display{
    font-family:var(--font-display); font-weight:700;
    font-size:clamp(24px,4.5vw,32px); line-height:1.25; letter-spacing:-.01em;
    margin:0 0 10px;
  }
  .hint{color:var(--muted); margin:0 0 8px;}

  /* ---------- 按钮 ---------- */
  .btn{
    font-family:var(--font-body); font-size:13px; font-weight:500; letter-spacing:.02em;
    padding:8px 14px; border-radius:var(--radius-sm); cursor:pointer; border:1px solid transparent;
    transition:background .18s var(--ease), color .18s var(--ease),
               border-color .18s var(--ease), transform .18s var(--ease), box-shadow .18s var(--ease);
  }
  .btn:active{transform:translateY(1px);}
  .btn-ghost{background:var(--surface); color:var(--text); border-color:transparent;}
  .btn-ghost:hover{background:var(--surface-2);}
  .btn-primary{background:var(--accent); color:var(--accent-ink);}
  .btn-primary:hover{opacity:.85;}
  .btn-primary[disabled]{
    background:var(--surface-2); color:var(--faint); cursor:not-allowed;
    transform:none; box-shadow:none; border:1px solid var(--border);
  }
  .top-actions{display:flex; justify-content:flex-end; gap:10px; margin-bottom:10px;}

  /* ---------- 表单 ---------- */
  .input{
    width:100%; background:var(--surface); color:var(--text);
    border:1px solid var(--border); border-radius:var(--radius-sm);
    padding:11px 14px; font:inherit; font-size:14.5px;
    transition:border-color .18s var(--ease), box-shadow .18s var(--ease);
  }
  textarea.input{min-height:88px; resize:vertical; line-height:1.6;}
  .input::placeholder{color:var(--faint);}
  .input:focus{outline:none; border-color:var(--accent); box-shadow:0 0 0 3px var(--accent-soft);}
  .form-col{display:flex; flex-direction:column; gap:10px; margin:14px 0 6px;}
  .form-group{display:flex; flex-direction:row; align-items:flex-start; gap:12px; margin:18px 0 6px;}
  .form-group textarea{flex:1;}
  .comment-action{display:flex; flex-direction:column; justify-content:flex-end; align-items:flex-end; gap:8px; flex-shrink:0;}
  .comment-tip{font-family:var(--font-mono); font-size:11px; color:var(--faint);}
  .cf-challenge{margin:4px 0;}
  .show-comment-input{margin-top:12px;}

  /* ---------- 悬浮提示 ---------- */
  .tooltip{position:relative; display:inline-block;}
  .tooltip .tooltiptext{
    visibility:hidden; background:var(--surface-2); color:var(--text);
    border:1px solid var(--border-strong); text-align:center; border-radius:8px; padding:6px 10px;
    position:absolute; z-index:5; bottom:130%; left:50%; transform:translateX(-50%);
    font-family:var(--font-mono); font-size:11px; white-space:nowrap;
    opacity:0; transition:opacity .2s var(--ease); box-shadow:var(--shadow-1);
  }
  .tooltip:hover .tooltiptext{visibility:visible; opacity:1;}

  /* ---------- 评论区 ---------- */
  .comment-list{margin-top:28px;}
  .comment-item{
    position:relative; padding:12px 16px 10px; margin:0 0 12px;
    background:var(--surface); border:0; border-radius:var(--radius);
  }
  .reply-item{margin-left:38px; background:transparent;}
  .reply-item::before{
    content:"\\21B3"; position:absolute; left:-26px; top:14px;
    color:var(--faint); font-family:var(--font-mono); font-size:14px;
  }
  .comment-meta{
    display:flex; flex-wrap:wrap; align-items:center; gap:2px 0;
    margin-top:6px;
  }
  .pin-chip{
    font-family:var(--font-mono); font-size:10px; letter-spacing:.18em; text-transform:uppercase;
    color:var(--accent); border:1px solid var(--accent); border-radius:5px;
    padding:2px 8px; margin-right:10px;
  }
  .hidden-tag{
    font-family:var(--font-mono); font-size:11px; letter-spacing:.14em; text-transform:uppercase;
    color:var(--danger); margin-bottom:8px;
  }
  .cid{font-family:var(--font-mono); font-size:11px; color:var(--faint); margin-right:10px;}
  .time{font-family:var(--font-mono); font-size:11.5px; color:var(--faint); margin-right:10px;}
  .act{
    font-size:12px; font-weight:400; letter-spacing:.02em; color:var(--muted); cursor:pointer;
    padding:4px 7px; border-radius:5px; background:none; border:none; display:inline-block;
    font-family:var(--font-body);
    transition:color .15s var(--ease), background .15s var(--ease);
  }
  .act:hover{color:var(--accent); background:var(--accent-soft); text-decoration:none;}
  .act-danger:hover{color:var(--danger); background:var(--danger-soft);}
  .act-accent{color:var(--accent);}
  .like-btn.liked{color:var(--accent);}
  .hidden-comment-placeholder{
    font-style:italic; color:var(--muted); background:var(--surface-2);
    border:1px dashed var(--border-strong); border-radius:var(--radius-sm); padding:10px 14px;
  }
  .show-btn{color:var(--accent); margin-left:8px; cursor:pointer; font-weight:700;}
  .hidden-content{margin-top:8px;}
  .markdown-content{font-size:15px;}
  .markdown-content.markdown-body{
    background:transparent; color:var(--text); font-family:var(--font-body);
    font-size:15px; margin:0; overflow-wrap:anywhere;
  }
  .admin-view{border-left:2px solid var(--accent); padding-left:12px;}
  .markdown-body a{color:var(--accent);}
  .markdown-body code{
    background:var(--surface-2); border-radius:5px; padding:2px 5px;
    font-family:var(--font-mono); font-size:.88em;
  }
  .markdown-body pre{background:var(--surface-2); border-radius:var(--radius-sm); padding:12px 14px;}
  .markdown-body pre code{background:transparent; padding:0;}
  .markdown-body blockquote{color:var(--muted); border-left:3px solid var(--border-strong);}
  .markdown-body img{max-width:100%; border-radius:var(--radius-sm);}

  /* ---------- 空状态 ---------- */
  .empty-state{padding:56px 20px; text-align:center; color:var(--muted);}
  .empty-sm{padding:34px 16px;}
  .empty-mark{
    font-family:var(--font-display); font-size:36px;
    color:var(--faint); line-height:1; margin-bottom:12px;
  }

  /* ---------- 表格（管理后台） ---------- */
  .table-wrap{overflow-x:auto; margin-top:6px;}
  .table-like{width:100%; border-collapse:collapse; font-size:14px;}
  .table-like th{
    font-family:var(--font-mono); font-size:10.5px; letter-spacing:.22em; text-transform:uppercase;
    color:var(--muted); text-align:left; padding:10px; white-space:nowrap;
    border-bottom:1px solid var(--border-strong);
  }
  .table-like td{padding:12px 10px; border-bottom:1px solid var(--border); vertical-align:middle;}
  .table-like tbody tr{transition:background .15s var(--ease);}
  .table-like tbody tr:hover{background:var(--surface);}
  .mono{font-family:var(--font-mono); font-variant-numeric:tabular-nums; font-size:13px;}
  .td-name{font-weight:700;}
  .td-key{color:var(--muted);}
  .td-intro{max-width:180px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; color:var(--muted);}
  .td-actions{white-space:nowrap;}
  .chip{
    display:inline-block; font-family:var(--font-mono); font-size:10px;
    letter-spacing:.16em; text-transform:uppercase; padding:3px 10px;
    border-radius:5px; border:1px solid var(--border-strong); color:var(--muted); white-space:nowrap;
  }
  .chip-ok{color:var(--accent); border-color:var(--accent);}
  .chip-warn{color:var(--danger); border-color:var(--danger);}
  .table-like .act{padding:5px 7px;}

  /* ---------- 区块标题（管理后台） ---------- */
  .section{margin-top:46px;}
  .section-title{
    font-family:var(--font-display); font-weight:700; font-size:17px;
    margin:0 0 8px; display:flex; align-items:baseline; gap:14px;
  }
  .section-title::after{content:""; flex:1; height:1px; background:var(--border);}

  /* ---------- 登录卡片 ---------- */
  .login-card{
    max-width:430px; margin:10vh auto 0; background:var(--surface);
    border:1px solid var(--border); border-radius:var(--radius-lg);
    padding:40px 36px; box-shadow:var(--shadow-1);
  }
  .login-card .display{font-size:clamp(26px,5vw,34px);}

  /* ---------- 通知 Toast ---------- */
  .notification-bar{
    position:fixed; left:50%; bottom:26px; transform:translateX(-50%);
    max-width:min(480px, calc(100vw - 40px));
    display:flex; align-items:center; gap:18px;
    background:var(--surface-2); border:1px solid var(--border); color:var(--text);
    padding:12px 20px; border-radius:var(--radius); box-shadow:var(--shadow-2);
    z-index:9999; font-size:13.5px;
  }
  .notification-bar.hidden{display:none;}
  .close-btn{cursor:pointer; font-weight:700; color:var(--muted); font-size:17px; line-height:1; background:none; border:none;}
  .close-btn:hover{color:var(--text);}
  @keyframes toast-in{from{opacity:0; transform:translate(-50%,12px);} to{opacity:1; transform:translate(-50%,0);}}
  .notification-bar.toast-in{animation:toast-in .35s var(--ease);}

  /* ---------- 入场动效 ---------- */
  @keyframes rise{from{opacity:0; transform:translateY(16px);} to{opacity:1; transform:none;}}
  .reveal{animation:rise .6s var(--ease) both;}
  .reveal-d1{animation-delay:80ms;}
  .reveal-d2{animation-delay:160ms;}
  .reveal-d3{animation-delay:240ms;}

  /* ---------- 响应式 ---------- */
  @media (max-width:640px){
    .page{padding:20px 14px 80px;}
    .form-group{flex-direction:column;}
    .comment-action{align-items:flex-end; width:100%;}
    .reply-item{margin-left:18px;}
    .reply-item::before{display:none;}
    .td-hide{display:none;}
    .notification-bar{border-radius:var(--radius); flex-wrap:wrap;}
  }

  /* ---------- 降级动效 ---------- */
  @media (prefers-reduced-motion:reduce){
    .reveal,.notification-bar.toast-in{animation:none;}
    *{transition:none !important;}
  }
  `;

  /** 解析 cookie 工具函数 */
  function parseCookie(cookieHeader) {
    const cookies = {};
    if (!cookieHeader) return cookies;
    const parts = cookieHeader.split(';');
    for (const part of parts) {
      const [name, ...rest] = part.trim().split('=');
      cookies[name] = rest.join('=');
    }
    return cookies;
  }

  /** 转义HTML，避免XSS。所有来自数据库/用户的文本进入模板前都必须过一遍。 */
function escapeHtml(str) {
    if (str === null || str === undefined || str === '') return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /** 内联 <script> 里的字符串字面量：JSON 转义，并把 < 变成 \u003c，防止 </script> 提前闭合 */
  function jsString(value) {
    return JSON.stringify(String(value === null || value === undefined ? '' : value))
      .replace(/</g, '\\u003c');
  }

  /** 内联 onclick="fn('...')" 里的参数：encodeURIComponent 不转义单引号，这里补上 */
  function jsArg(value) {
    return encodeURIComponent(String(value === null || value === undefined ? '' : value))
      .replace(/'/g, '%27');
  }

  // 评论与举报理由的长度上限（服务端强制，前端 maxlength 只是提示）
  const MAX_COMMENT_LENGTH = 2000;
  const MAX_REPORT_REASON = 300;

  /**
   * 轻量 Markdown 渲染（服务端完成，不增加任何客户端请求）。
   * 之前的 marked 从未真正加载（模块级 `let marked = null` 之后再没有赋值），
   * 评论原文被直接塞进 innerHTML —— 等于存储型 XSS；那个 35KB 同步脚本也白拖首屏。
   * 现在先整体转义 HTML，再做记号替换，因此任何输入都不可能注入标签。
   * 支持：``` 代码块、`行内代码`、**粗体**、*斜体*、[文字](http/https) 、换行。
   */
  function parseMarkdown(md) {
    if (!md) return '';
    let s = escapeHtml(String(md));
    // 代码块 / 行内代码 / 链接先抽成占位符，避免里面的 * 和括号被后续规则改写
    const stash = [];
    const hold = (html) => `\u0000${stash.push(html) - 1}\u0000`;
    s = s.replace(/```([\s\S]*?)```/g, (_, code) =>
      hold(`<pre><code>${code.replace(/^\n+|\n+$/g, '')}</code></pre>`));
    s = s.replace(/`([^`\n]+)`/g, (_, code) => hold(`<code>${code}</code>`));
    // 只放行 http/https，javascript: / data: 之类原样当文本
    s = s.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g,
      (_, text, href) => hold(`<a href="${href}" target="_blank" rel="nofollow noopener noreferrer">${text}</a>`));
    s = s.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
    s = s.replace(/\r?\n/g, '<br>');
    s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => stash[Number(i)] || '');
    return s;
  }

  // 获取语言
  async function getLanguage(request) {
    const cookie = parseCookie(request.headers.get("Cookie") || "");
    if (cookie.lang) {
      return cookie.lang;
    }
    // 从 Accept-Language 头中获取语言偏好
    const acceptLanguage = request.headers.get('Accept-Language');
    if (acceptLanguage) {
      const languages = acceptLanguage.split(',').map(lang => lang.trim().split(';')[0]);
      if (languages.some(lang => lang.startsWith('zh'))) {
        return 'zh-CN';
      }
    }
    return 'en'; // 默认英文
  }

  // 获取主题
  async function getTheme(request) {
    const cookie = parseCookie(request.headers.get("Cookie") || "");
        const urlParams = new URL(request.url).searchParams;
    return urlParams.get('theme') || cookie.theme || 'dark';
  }

  /** 设置主题/语言的 cookie */
  function setCookie(name, value, res) {
    res.headers.append('Set-Cookie', `${name}=${value}; Path=/; SameSite=Lax; Max-Age=3600`);
  }

  /**  显示通知栏 */
  function showNotification(msg) {
    const notificationHtml = `
    <div id="notificationBar" class="notification-bar">
      <span id="notificationText">${msg}</span>
      <span id="closeNotification" class="close-btn">×</span>
    </div>
  `;
    return notificationHtml;
  }
  let marked = null; // 使用全局变量存储 marked，避免重复加载

  export default {
    async fetch(request, env) {
      const url = new URL(request.url);
      const pathname = url.pathname;

      // 初始化语言
      const lang = await getLanguage(request);
      // 初始化主题
      const theme = await getTheme(request);

      // 路由分发
      if (pathname === '/' && request.method === 'GET') {
        // 首页：显示登录表单 or 管理面板
        return handleHomePage(request, env, lang, theme);
      } else if (pathname === '/login' && request.method === 'POST') {
        // 管理员登录
        return handleLogin(request, env);
      } else if (pathname === '/create' && request.method === 'POST') {
        // 创建讨论区(管理员)
        return handleCreateCommentArea(request, env);
      } else if (pathname.startsWith('/area/') && request.method === 'GET') {
        // 访问某个讨论区 or 获取评论 JSON
        if (pathname.endsWith('/comments')) {
          return handleGetComments(request, env);
        } else {
          // 讨论区页面
          return handleCommentAreaPage(request, env, lang, theme);
        }
      } else if (pathname.startsWith('/area/') && request.method === 'POST') {
        // 评论 or 举报
        if (pathname.endsWith('/comment')) {
          return handlePostComment(request, env);
        }
        if (pathname.match(/^\/area\/[^/]+\/comment\/\d+\/report$/)) {
          return handleReportComment(request, env);
        }
          if (pathname.match(/^\/area\/[^/]+\/comment\/\d+\/like$/)) {
              return handleLikeComment(request, env);
          }
      }

      // 管理端操作
      if (pathname.startsWith('/admin/') && request.method === 'POST') {
        const matchDeleteArea = pathname.match(/^\/admin\/area\/([^/]+)\/delete$/);
        if (matchDeleteArea) {
          return handleDeleteArea(matchDeleteArea[1], request, env);
        }
        const matchHideArea = pathname.match(/^\/admin\/area\/([^/]+)\/toggleHide$/);
        if (matchHideArea) {
          return handleToggleHideArea(matchHideArea[1], request, env);
        }
        const matchPinComment = pathname.match(/^\/admin\/comment\/(\d+)\/togglePin$/);
        if (matchPinComment) {
          const commentId = parseInt(matchPinComment[1], 10);
          return handleTogglePinComment(commentId, request, env);
        }
        const matchResolveReport = pathname.match(/^\/admin\/reports\/resolve\/(\d+)$/);
        if (matchResolveReport) {
          return handleResolveReport(parseInt(matchResolveReport[1], 10), request, env);
        }
        const matchToggleHideComment = pathname.match(/^\/admin\/comment\/(\d+)\/toggleHide$/);
        if (matchToggleHideComment) {
          const commentId = parseInt(matchToggleHideComment[1], 10);
          return handleToggleHideComment(commentId, request, env);
        }
      }

      // 获取更详尽的管理员信息，如讨论区列表、举报列表
      if (pathname === '/admin/extendedInfo' && request.method === 'GET') {
        return handleAdminExtendedInfo(request, env);
      }

      // 处理语言切换
      if (pathname === '/setLang' && request.method === 'POST') {
        return handleSetLang(request, env);
      }
      // 处理主题切换
      if(pathname === '/setTheme' && request.method === 'POST') {
        return handleSetTheme(request, env);
      }

      // 新增：处理嵌入页面的路由
      if (pathname.startsWith('/embed/area/') && request.method === 'GET') {
          const areaKey = decodeURIComponent(pathname.replace(/^\/embed\/area\//, ''));
        return handleEmbedCommentArea(areaKey, request, env, lang, theme);
      }

      return new Response("Not Found", { status: 404 });
    }
  };

  /* ============================================================
   * 页面公共 <head> 片段
   * 说明：这里原本同步加载 marked.min.js（35KB）和 github-markdown.min.css（25KB）。
   * marked 在 Worker 里从未被赋值，评论正文一直是「原样返回」，两个资源都是死代码，
   * 却会阻塞首屏渲染。已全部移除，评论正文改为纯文本转义输出（见 parseMarkdown）。
   * 字体本来就用系统栈，Google Fonts 的 preconnect 也没有任何作用，一并删掉。
   * ============================================================ */
  const HEAD_ASSETS = `
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link rel="preconnect" href="https://challenges.cloudflare.com" crossorigin>
        <link rel="dns-prefetch" href="https://challenges.cloudflare.com">
  `;

  /**
   * Turnstile 脚本：只给真正有评论表单的页面用，并且只在配了 sitekey 时才输出。
   * 放在 <head> 里带 defer，让它和 HTML 解析并行下载（原先放在 body 末尾，
   * 要等整页解析完才开始下载）；用 render=explicit 配合页面里的 turnstile.render。
   */
  const turnstileHead = (env) => (env.TURNSTILE_SITEKEY
    ? `<script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" defer fetchpriority="high"></script>`
    : '');

  /* ============================================================
   * 客户端公共 JS 片段：通知 Toast + 主题/语言切换
   * ============================================================ */
  const CLIENT_TOAST_JS = (t) => `
            /* 所有拼进 innerHTML 的动态文本都要先过这个函数（评论内容、举报理由、讨论区名称/介绍） */
            function escHtml(v) {
                return String(v === null || v === undefined ? '' : v)
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;')
                    .replace(/"/g, '&quot;')
                    .replace(/'/g, '&#39;');
            }
            const notificationBar = document.getElementById('notificationBar');
            const notificationText = document.getElementById('notificationText');
            const closeNotification = document.getElementById('closeNotification');
            closeNotification.addEventListener('click', () => notificationBar.classList.add('hidden'));
            function showNotification(msg) {
                notificationText.textContent = msg;
                notificationBar.classList.remove('hidden');
                notificationBar.classList.remove('toast-in');
                void notificationBar.offsetWidth; // 重新触发入场动画
                notificationBar.classList.add('toast-in');
                clearTimeout(window.__toastTimer);
                window.__toastTimer = setTimeout(() => notificationBar.classList.add('hidden'), 4200);
            }
  `;

  const CLIENT_TOGGLE_JS = (t) => `
        // 切换主题
        const toggleThemeBtn = document.getElementById('toggleTheme');
        if(toggleThemeBtn){
        toggleThemeBtn.addEventListener('click', async () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        const res = await fetch('/setTheme', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ theme: newTheme }) });
        if (res.ok) {
        document.documentElement.setAttribute('data-theme', newTheme);
        toggleThemeBtn.textContent = newTheme === 'light' ? '${t.dark}' : '${t.light}';
        } else {
        showNotification('${t.notification_toggle_failed}：' + (await res.text()));
        }
        });
        }

        // 切换语言
        const toggleLangBtn = document.getElementById('toggleLang');
        if(toggleLangBtn){
        toggleLangBtn.addEventListener('click', async () => {
        const currentLang = document.documentElement.lang || 'zh-CN';
        const newLang = currentLang === 'zh-CN' ? 'en' : 'zh-CN';
        const res = await fetch('/setLang', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang: newLang }) });
        if(res.ok){
        document.documentElement.lang = newLang;
        toggleLangBtn.textContent = newLang === 'zh-CN' ? 'EN' : '中文';
            location.reload();
        }   else {
        showNotification('${t.notification_toggle_failed}：' + (await res.text()));
        }
        });
        }
  `;

  async function handleEmbedCommentArea(areaKey, request, env, lang, theme) {
    const t = i18n[lang];
    const area = await env.DB.prepare(`
    SELECT * FROM comment_areas WHERE area_key = ?
    `).bind(areaKey).first();

    if (!area || area.hidden === 1) {
        return new Response("Comment area not available", { status: 404 });
    }
    const html = `
    <!DOCTYPE html>
    <html lang="${lang}" data-theme="${theme}">
    <head>
        <title>${t.comment_title} - ${escapeHtml(area.name)}</title>
        ${HEAD_ASSETS}
        ${turnstileHead(env)}
        <style>${SHARED_CSS}</style>
    </head>
    <body data-theme="${theme}">
    <div class="page page-embed">
    <header class="reveal">
        <div class="kicker">Comments</div>
        <h1 class="display">${escapeHtml(area.name)}</h1>
        ${area.intro ? `<p class="hint">${escapeHtml(area.intro)}</p>` : ''}
    </header>
    <div class="show-comment-input reveal reveal-d1" id="showCommentInput">
    <button id="showInputBtn" class="btn btn-ghost" type="button">✎ ${t.show_comment_input}</button>
    </div>
    <div id="commentForm" class="form-group" style="display: none;">
            <textarea id="newComment" class="input" maxlength="2000" placeholder="${t.comment_placeholder}"></textarea>
            <div class="comment-action">
                <input type="hidden" id="parentId" value="0" />
                <div class="cf-challenge" data-sitekey="${env.TURNSTILE_SITEKEY || ''}" data-theme="${theme}" style="display:none;"></div>
                <div class="tooltip">
            <button id="submitBtn" class="btn btn-primary" type="button" disabled>${t.submit_comment_btn}
                        <span class="tooltiptext" id="submitTooltip">${t.notification_missing_input}</span>
                    </button>
            </div>
                <div class="comment-tip">${t.comment_tip}</div>
            </div>
    </div>
    <div class="comment-list" id="commentList" aria-live="polite">${t.loading}</div>
    <!-- 通知 Toast -->
    <div id="notificationBar" class="notification-bar hidden" role="status">
            <span id="notificationText"></span>
                <button id="closeNotification" class="close-btn" type="button" aria-label="close">×</button>
        </div>
        <script>
            ${CLIENT_TOAST_JS(t)}
            /* 讨论区 key 来自 URL，直接拼进脚本字符串会破坏语法；统一用 JSON 转义后的常量 */
            const AREA_PATH = ${jsString('/area/' + encodeURIComponent(areaKey))};
            let commentList =  document.getElementById('commentList');
            let comments = []; // 缓存评论数据
            async function loadComments() {
                commentList.textContent = '${t.loading}';
                let res;
                try {
                    res = await fetch(AREA_PATH + '/comments');
                } catch (err) {
                    /* 请求根本没到达服务器：给出可执行的提示，而不是永远停在“加载中” */
                    console.warn('[cf-comment] 评论加载失败', err);
                    commentList.textContent = '${t.load_failed}';
                    return;
                }
                if (!res.ok) {
                    commentList.textContent = '${t.notification_not_found}';
                return;
                }
                try {
                    comments = await res.json();
                } catch (err) {
                    commentList.textContent = '${t.load_failed}';
                    return;
                }
                renderComments(comments);
            }
            // 将平面评论数据组装成树形结构
            function buildCommentTree(list) {
            const map = {};
                list.forEach(c => { map[c.id] = { ...c, replies: [] }; });
                const roots = [];
                list.forEach(c => {
                    // 父评论可能已被隐藏或删除：这条回复仍要显示出来，不能让它在页面上凭空消失
                    if (c.parent_id && c.parent_id !== 0 && map[c.parent_id]) {
                        map[c.parent_id].replies.push(map[c.id]);
                    } else {
                        roots.push(map[c.id]);
                    }
            });
                return roots;
            }
            // 判断是否登录管理员
                const authed = document.cookie.includes('auth=1');
            // 渲染评论树
            function renderComments(comments) {
                    commentList.innerHTML = '';
                if (comments.length === 0) {
                    commentList.innerHTML = \`<div class="empty-state"><div class="empty-mark">❝</div><div>${t.no_comments}</div></div>\`;
                    return;
                }
            const tree = buildCommentTree(comments);
                tree.forEach(comment => {
                        commentList.appendChild(renderCommentItem(comment));
                });
            }
            function renderCommentItem(comment) {
                const div = document.createElement('div');
                div.className = 'comment-item' + (comment.parent_id ? ' reply-item' : '');
                // 如果评论被隐藏
            if (comment.hidden === 1) {
                // 管理员可直接查看原文，普通用户默认折叠
                if (authed) {
                    // 管理员视角: 可看到原文 + 「取消隐藏」操作
                    div.innerHTML = \`
                    <div class="hidden-tag">${t.comment_hidden} · ${t.admin_panel_title}</div>
                    <div class="markdown-content markdown-body admin-view">\${comment.html_content}</div>
                    <div class="comment-meta">
                        <span class="cid">#\${comment.id}</span>
                        <small class="time">\${escHtml(comment.created_at)}</small>
                        <span class="act reply-btn" data-comment-id="\${comment.id}">${t.reply_btn}</span>
                        <span class="act report-btn" onclick="reportComment(\${comment.id})">${t.report_comment}</span>
                        <span class="act" onclick="toggleHideComment(\${comment.id})">${t.unhide}</span>
                    </div>
                    \`;
                } else {
                    // 普通用户: 仅显示「此评论已被隐藏」，点击「查看」再展开
                    div.innerHTML = \`
                    <div class="hidden-comment-placeholder">
                        ${t.comment_hidden}
                            <span class="show-btn" onclick="toggleHiddenContent(this, \${comment.id})">${t.view_comment}</span>
                        </div>
                    <div class="hidden-content" style="display:none;">
                            <div class="markdown-content markdown-body">\${comment.html_content}</div>
                        <div class="comment-meta">
                            <span class="cid">#\${comment.id}</span>
                            <small class="time">\${escHtml(comment.created_at)}</small>
                            <span class="act reply-btn" data-comment-id="\${comment.id}">${t.reply_btn}</span>
                            <span class="act report-btn" onclick="reportComment(\${comment.id})">${t.report_comment}</span>
                        </div>
                    </div>
                    \`;
                }
            } else {
                // 未隐藏
                div.innerHTML = \`
                        <div class="markdown-content markdown-body">\${comment.html_content}</div>
                        <div class="comment-meta">
                            \${comment.pinned ? \`<span class="pin-chip">${t.pin}</span>\` : ''}
                            <span class="cid">#\${comment.id}</span>
                            <small class="time">\${escHtml(comment.created_at)}</small>
                            <span class="act reply-btn" data-comment-id="\${comment.id}">${t.reply_btn}</span>
                            <span class="act report-btn" onclick="reportComment(\${comment.id})">${t.report_comment}</span>
                            <span class="act like-btn\${comment.liked ? ' liked' : ''}" data-comment-id="\${comment.id}" onclick="likeComment(\${comment.id})">\${comment.liked ? '${t.liked}' : '${t.like}'}\${comment.likes > 0 ? \` (\${comment.likes})\` : ''}</span>
                            \${authed ? \`<span class="act" onclick="toggleHideComment(\${comment.id})">${t.hide}</span><span class="act" onclick="togglePinComment(\${comment.id})">\${comment.pinned ? '${t.unpin}' : '${t.pin}'}</span>\` : ''}
                        </div>
                \`;
            }
        // 若有子回复
            if (comment.replies && comment.replies.length > 0) {
                    comment.replies.forEach(r => {
                            div.appendChild(renderCommentItem(r));
                    });
            }
                return div;
            }

            // 前端切换「已隐藏」评论的显示/折叠
            window.toggleHiddenContent = (trigger, commentId) => {
                const wrapper = trigger.closest('.hidden-comment-placeholder').nextElementSibling;
                if (!wrapper) return;
                const isHidden = (wrapper.style.display === 'none');
                wrapper.style.display = isHidden ? 'block' : 'none';
                    trigger.textContent = isHidden ? '${t.collapse_comment}' : '${t.view_comment}';
            };

            // 切换单条评论隐藏(仅管理员)
            window.toggleHideComment = async (commentId) => {
                const res = await fetch('/admin/comment/' + commentId + '/toggleHide', { method: 'POST' });
                if (res.ok) {
                    showNotification('${t.notification_comment_hidden_toggle}');
                    // 局部更新
                    const index = comments.findIndex(c => c.id === commentId);
                    if (index !== -1) {
                            comments[index].hidden = comments[index].hidden === 1 ? 0 : 1;
                    }
                    renderComments(comments);
                } else {
                    showNotification('${t.notification_toggle_failed}：' + (await res.text()));
                }
            }
        // 切换单条评论置顶(仅管理员)
            window.togglePinComment = async (commentId) => {
                const res = await fetch('/admin/comment/' + commentId + '/togglePin', { method: 'POST' });
                if (res.ok) {
                        showNotification('${t.notification_toggle_success}');
                        // 局部更新
                        const index = comments.findIndex(c => c.id === commentId);
                        if (index !== -1) {
                                comments[index].pinned = comments[index].pinned === 1 ? 0 : 1;
                        }
                        renderComments(comments);
                } else {
                    showNotification('${t.notification_toggle_failed}：' + (await res.text()));
                }
            }
            // 监听输入框
            const newCommentInput = document.getElementById('newComment');
                const submitButton = document.getElementById('submitBtn');
            const submitTooltip = document.getElementById('submitTooltip');
        const cfChallenge = document.querySelector('.cf-challenge');
                            /* 性能优化：页面加载即后台预渲染（token 提前就绪），重复打开只显示不重建；
                       提交成功后用 turnstile.reset 换新 token，不再整卡重渲染 */
                    function renderChallenge(themeOverride) {
                        const challengeDiv = document.querySelector('.cf-challenge');
                        if (!challengeDiv) return;
                        const sitekey = '${env.TURNSTILE_SITEKEY || ''}';
                        if (!sitekey) return; /* 未配置 sitekey：不渲染也不拦截 */
                        if (window.__challengeWidget != null) { challengeDiv.style.display = 'block'; return; } /* 已渲染：直接复用，避免重复挑战 */
                        challengeDiv.style.display = 'block';
                        let tries = 0;
                        (function attempt() {
                            tries++;
                            if (window.turnstile) {
                                try {
                                    window.__challengeWidget = turnstile.render(challengeDiv, {
                                        sitekey: sitekey,
                                        theme: themeOverride || '${theme}',
                                        'error-callback': function() { showNotification('${t.turnstile_error}'); }
                                    });
                                } catch (err) {
                                    showNotification('${t.turnstile_failed}');
                                }
                            } else if (tries <= 50) {
                                setTimeout(attempt, 300);
                            } else {
                                showNotification('${t.turnstile_failed}');
                            }
                        })();
                    }
                    function resetChallenge() {
                        if (window.turnstile && window.__challengeWidget != null) {
                            turnstile.reset(window.__challengeWidget); /* 秒换新 token，不重建 iframe */
                        }
                    }
                    renderChallenge(); /* 页面加载即预渲染，用户点开输入框时 token 通常已就绪 */

        function checkFormValidity() {
            const needCaptcha = Boolean(cfChallenge.dataset.sitekey);
            if(newCommentInput.value.trim() && (!needCaptcha || cfChallenge.querySelector('[name="cf-turnstile-response"]')?.value)){
                    submitButton.disabled = false;
                    submitTooltip.style.visibility = 'hidden';
                } else {
                        submitButton.disabled = true;
                        submitTooltip.style.visibility = 'visible';
                    if(!newCommentInput.value.trim()){
                            submitTooltip.textContent = '${t.notification_comment_missing_content}';
                    } else if(needCaptcha && !cfChallenge.querySelector('[name="cf-turnstile-response"]')?.value){
                            submitTooltip.textContent = '${t.verification_required}';
                    }
                }
            }
        newCommentInput.addEventListener('input', checkFormValidity);
        cfChallenge.addEventListener('DOMSubtreeModified', checkFormValidity);
                // 显示评论输入
                document.getElementById('showInputBtn').addEventListener('click', () => {
                document.getElementById('commentForm').style.display = 'flex';
                document.getElementById('showCommentInput').style.display = 'none';
                    // 初始化 Turnstile
                    const challengeDiv = document.querySelector('.cf-challenge');
                    renderChallenge('${theme}');
                });
            // 启动回复
            document.addEventListener('click', e => {
                    if (e.target && e.target.classList.contains('reply-btn')) {
                        const commentId = e.target.dataset.commentId;
                            document.getElementById('parentId').value = commentId;
                        document.getElementById('commentForm').style.display = 'flex';
                        document.getElementById('showCommentInput').style.display = 'none';
                    document.getElementById('newComment').focus();
                        // 初始化 Turnstile
                            const challengeDiv = document.querySelector('.cf-challenge');
                        renderChallenge('${theme}');
                }
            });

                // 提交评论
                submitButton.addEventListener('click', async () => {
                    const content = document.getElementById('newComment').value.trim();
                    const parentId = document.getElementById('parentId').value || '0';
                    if (!content) {
                        showNotification('${t.notification_comment_missing_content}');
                        return;
                    }
            // Turnstile token
                    const token = document.querySelector('[name="cf-turnstile-response"]')?.value || '';
                    const formData = new FormData();
                    formData.append('content', content);
                    formData.append('parent_id', parentId);
                    formData.append('cf-turnstile-response', token);
                // 防连点：提交期间按钮保持禁用，避免同一段内容发两遍
                if (submitButton.dataset.sending === '1') return;
                submitButton.dataset.sending = '1';
                submitButton.disabled = true;
                let res;
                try {
                    res = await fetch(AREA_PATH + '/comment', { method: 'POST', body: formData });
                } catch (err) {
                    showNotification('${t.notification_comment_submit_failed}：' + err.message);
                    submitButton.dataset.sending = '0';
                    submitButton.disabled = false;
                    return;
                }
                submitButton.dataset.sending = '0';
                submitButton.disabled = false;
                    if (res.ok) {
                        document.getElementById('newComment').value = '';
                        document.getElementById('parentId').value = '0';
                            // 重新获取评论
                        const res = await fetch(AREA_PATH + '/comments');
                        if (!res.ok) {
                                showNotification('${t.notification_comment_submit_failed}：' + (await res.text()));
                                return;
                    }
                        comments = await res.json();
                        renderComments(comments);
                    // 隐藏并重置 Turnstile
                    const challengeDiv = document.querySelector('.cf-challenge');
                    challengeDiv.style.display = 'none';
           setTimeout(() => {
               resetChallenge();
               challengeDiv.style.display = 'block';
           }, 100);
                    } else {
                            showNotification('${t.notification_comment_submit_failed}：' + (await res.text()));
                    }
                });
            // 点赞评论
            window.likeComment = async (commentId) => {
                    const res = await fetch(AREA_PATH + '/comment/' + commentId + '/like', { method: 'POST' });
                    if (res.ok) {
                        // 计数以服务端为准：点赞是 toggle，同一访客再点即取消
                        let data = null;
                        try { data = await res.json(); } catch (e) {}
                        const index = comments.findIndex(c => c.id === commentId);
                        if (index !== -1) {
                            if (data && typeof data.likes === 'number') {
                                comments[index].liked = !!data.liked;
                                comments[index].likes = data.likes;
                            } else {
                                comments[index].liked = !comments[index].liked;
                                comments[index].likes = comments[index].liked ? comments[index].likes + 1 : Math.max(0, comments[index].likes - 1);
                            }
                        }
                        renderComments(comments);
                } else {
                    showNotification('${t.notification_toggle_failed}：' + (await res.text()));
                }
            }
            // 举报评论
            window.reportComment = async (commentId) => {
                const reason = prompt('${t.report_comment}:');
                if (!reason) return;
                const formData = new FormData();
                formData.append('reason', reason);
            const res = await fetch(AREA_PATH + '/comment/' + commentId + '/report', {
                    method: 'POST',
                        body: formData
                });
                if (res.ok) {
                        showNotification('${t.notification_report_success}');
                    } else {
                        showNotification('${t.notification_report_failed}：' + (await res.text()));
                }
            }
        loadComments();
        // 初始化主题和语言
            document.documentElement.setAttribute('data-theme', '${theme}');
            document.documentElement.lang = '${lang}';
            function sendHeight() {
                  console.log("Sending iframe height");
                   window.parent.postMessage({
                    type: 'iframe-resize',
                    height: document.documentElement.scrollHeight,
                    id: ${jsString(areaKey)}
                   }, '*'); // Target all origins - careful in production
                  }
               window.onload = function() {
                   console.log("iframe onload");
                   sendHeight();
                   // Re-send height when content changes dynamically
                    const observer = new MutationObserver(sendHeight);
                     observer.observe(document.body, { childList: true, subtree: true });
                }


        </script>
        <!-- Turnstile 脚本已移到 <head>（turnstileHead），此处不再重复加载 -->
    </div>
    </body>
    </html>
`;
    return new Response(html, {
        headers: { 'Content-Type': 'text/html;charset=UTF-8',
            'Access-Control-Allow-Origin': '*', // Allow any origin
            'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type'
        },
    });
}

 /** 首页：未登录 => 显示登录；已登录 => 管理面板(显示更详尽信息) */
 async function handleHomePage(request, env, lang, theme) {
     const cookie = parseCookie(request.headers.get("Cookie") || "");
     const authed = (cookie.auth === "1");
     const url = new URL(request.url);
     const t = i18n[lang];
     // 如果只是想获取管理员的讨论区列表、举报列表等 JSON
     if (url.searchParams.get('_extendedInfo') === '1' && authed) {
         return handleAdminExtendedInfo(request, env);
     }
     const html = `
 <!DOCTYPE html>
 <html lang="${lang}" data-theme="${theme}">
 <head>
 <title>${t.home_title}</title>
 ${HEAD_ASSETS}
 <style>${SHARED_CSS}</style>
 </head>
 <body data-theme="${theme}">
 <div class="page page-admin">
 <div class="top-actions reveal">
 <button id="toggleTheme" class="btn btn-ghost" type="button">${theme === 'light' ? t.dark : t.light}</button>
 <button id="toggleLang" class="btn btn-ghost" type="button">${lang === 'zh-CN' ? 'EN' : '中文'}</button>
 </div>

 <div id="loginSection" class="${authed ? 'hidden' : ''}">
 <div class="login-card reveal">
 <div class="kicker">Admin</div>
 <h1 class="display">${t.login_title}</h1>
 <div class="form-col">
 <input type="password" id="passwordInput" class="input" placeholder="${t.password_placeholder}" />
 <button id="loginBtn" class="btn btn-primary" type="button">${t.login_btn}</button>
 </div>
 </div>
 </div>

 <!-- 通知 Toast -->
 <div id="notificationBar" class="notification-bar hidden" role="status">
 <span id="notificationText"></span>
 <button id="closeNotification" class="close-btn" type="button" aria-label="close">×</button>
 </div>

 <div id="adminSection" class="${!authed ? 'hidden' : ''}">
 <div class="kicker reveal">Console</div>
 <h1 class="display reveal reveal-d1">${t.admin_panel_title}</h1>

 <section class="section reveal reveal-d2">
 <h2 class="section-title">${t.area_list_title}</h2>
 <div class="table-wrap"><div id="areaList">${t.loading}</div></div>
 </section>

 <section class="section reveal reveal-d2">
 <h2 class="section-title">${t.create_area_title}</h2>
 <div class="form-col">
 <input type="text" id="areaName" class="input" placeholder="${t.area_name_placeholder}" />
 <input type="text" id="areaKey" class="input" placeholder="${t.area_key_placeholder}" />
 <textarea id="areaIntro" class="input" placeholder="${t.area_intro_placeholder}"></textarea>
 <div><button id="createAreaBtn" class="btn btn-primary" type="button">${t.create_btn}</button></div>
 </div>
 </section>

 <section class="section reveal reveal-d3">
 <h2 class="section-title">${t.report_management_title}</h2>
 <div class="table-wrap"><div id="reportList">${t.loading}</div></div>
 </section>
 </div>
 </div>
 <script>
 const authed = ${authed ? 'true' : 'false'};
 ${CLIENT_TOAST_JS(t)}

 if (authed) {
 // 加载管理信息
 fetchExtendedInfo();
 }
 // 登录按钮
 const loginBtn = document.getElementById('loginBtn');
 if (loginBtn) {
 loginBtn.addEventListener('click', async () => {
     const pw = document.getElementById('passwordInput').value.trim();
     if (!pw) {
         showNotification('${t.notification_input_password}');
         return;
     }
     const res = await fetch('/login', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ password: pw })
     });
     const data = await res.json();
     if (!data.success) {
         showNotification(data.message || '${t.notification_login_failed}');
     } else {
         location.reload();
     }
 });
 }

 // 创建讨论区
 const createAreaBtn = document.getElementById('createAreaBtn');
 if (createAreaBtn) {
 createAreaBtn.addEventListener('click', async () => {
     const areaName = document.getElementById('areaName').value.trim();
     const areaKey = document.getElementById('areaKey').value.trim();
     const areaIntro = document.getElementById('areaIntro').value.trim();
     if (!areaName || !areaKey) {
         showNotification('${t.notification_missing_input}');
         return;
     }
     const formData = new FormData();
     formData.append('area_name', areaName);
     formData.append('area_key', areaKey);
     formData.append('intro', areaIntro);
     const res = await fetch('/create', { method: 'POST', body: formData });
     if (res.ok) {
         showNotification('${t.notification_create_success}');
      // 清空
      document.getElementById('areaName').value = '';
       document.getElementById('areaKey').value = '';
       document.getElementById('areaIntro').value = '';
      await fetchExtendedInfo(); // 刷新
     } else {
         showNotification('${t.notification_create_failed}：' + (await res.text()));
     }
 });
 }

 async function fetchExtendedInfo() {
 // 获取管理端的详细信息
 const res = await fetch('/?_extendedInfo=1');
 if (!res.ok) {
 document.getElementById('areaList').textContent = '加载失败';
 document.getElementById('reportList').textContent = '加载失败';
 return;
 }
 const data = await res.json();
 renderAreaList(data.areas);
 renderReportList(data.reports);
 }

 // 渲染讨论区列表
 function renderAreaList(areas) {
 const div = document.getElementById('areaList');
 if (areas.length === 0) {
 div.innerHTML = \`<div class="empty-state empty-sm"><div class="empty-mark">❝</div><div>${t.no_areas}</div></div>\`;
 return;
 }

 let html = \`
 <table class="table-like">
 <thead>
     <tr>
         <th class="td-hide">${t.area_id}</th>
         <th>${t.area_name}</th>
         <th>${t.area_key}</th>
         <th>${t.area_hidden}</th>
         <th class="td-hide">${t.area_intro}</th>
         <th>${t.area_comments}</th>
         <th>${t.area_action}</th>
     </tr>
 </thead>
 <tbody>
 \`;

 areas.forEach(a => {
 html += \`
 <tr>
     <td class="mono td-hide">\${a.id}</td>
     <td class="td-name">\${escHtml(a.name)}</td>
     <td class="mono td-key">\${escHtml(a.area_key)}</td>
     <td>\${a.hidden ? \`<span class="chip chip-warn">${t.hide}</span>\` : \`<span class="chip chip-ok">OK</span>\`}</td>
     <td class="td-intro td-hide">\${escHtml(a.intro) || '—'}</td>
     <td class="mono">\${a.comment_count}</td>
     <td class="td-actions">
         <a class="act act-accent" href="/area/\${encodeURIComponent(a.area_key)}" target="_blank" rel="noopener">${t.view}</a>
          <span class="act" onclick="toggleHideArea('\${jsArg(a.area_key)}')">
           \${a.hidden ? '${t.unhide}' : '${t.hide}'}
         </span>
         <span class="act act-danger" onclick="deleteArea('\${jsArg(a.area_key)}')">${t.delete}</span>
     </td>
 </tr>
 \`;
 });

 html += \`
 </tbody>
 </table>
 \`;
 div.innerHTML = html;
 }
 // 渲染举报列表
 function renderReportList(reports) {
 const div = document.getElementById('reportList');
 if (reports.length === 0) {
   div.innerHTML = \`<div class="empty-state empty-sm"><div class="empty-mark">❝</div><div>${t.no_reports}</div></div>\`;
   return;
 }
 let html = \`
 <table class="table-like">
 <thead>
     <tr>
     <th class="td-hide">${t.report_id}</th>
     <th>${t.report_comment_id}</th>
     <th class="td-hide">${t.report_content}</th>
     <th>${t.report_reason}</th>
     <th class="td-hide">${t.report_created_at}</th>
     <th>${t.report_resolved}</th>
     <th>${t.area_action}</th>
     </tr>
 </thead>
 <tbody>
 \`;
 reports.forEach(r => {
 html += \`
 <tr>
     <td class="mono td-hide">\${r.id}</td>
     <td class="mono">\${r.comment_id}</td>
     <td class="td-intro td-hide">\${escHtml(r.comment_content) || '—'}</td>
 <td>\${escHtml(r.reason)}</td>
 <td class="mono td-hide">\${escHtml(r.created_at)}</td>
 <td>\${r.resolved ? \`<span class="chip chip-ok">${t.report_resolved}</span>\` : \`<span class="chip chip-warn">${t.pending}</span>\`}</td>
 <td class="td-actions">
     \${r.resolved ? '' : \`<span class="act act-accent" onclick="resolveReport(\${r.id})">${t.resolve_report}</span>\`}
     <span class="act" onclick="toggleHideComment(\${r.comment_id})">${t.toggle_hide_comment}</span>
     </td>
 </tr>
 \`;
 });
 html += \`
 </tbody>
 </table>
 \`;
 div.innerHTML = html;
 }

 // 切换讨论区隐藏
 async function toggleHideArea(areaKey) {
 const res = await fetch('/admin/area/' + areaKey + '/toggleHide', { method: 'POST' });
 if (res.ok) {
   showNotification('${t.notification_toggle_success}');
   await fetchExtendedInfo();
 } else {
   showNotification('${t.notification_toggle_failed}：' + (await res.text()));
 }
 }

 // 切换单条评论隐藏
 async function toggleHideComment(commentId) {
 const res = await fetch('/admin/comment/' + commentId + '/toggleHide', { method: 'POST' });
 if (res.ok) {
   showNotification('${t.notification_comment_hidden_toggle}');
   await fetchExtendedInfo();
 } else {
   showNotification('${t.notification_toggle_failed}：' + (await res.text()));
 }
 }
 // 切换单条评论置顶状态
 async function togglePinComment(commentId) {
 const res = await fetch('/admin/comment/' + commentId + '/togglePin', { method: 'POST' });
 if (res.ok) {
 showNotification('${t.notification_toggle_success}');
 await fetchExtendedInfo();
 } else {
 showNotification('${t.notification_toggle_failed}：' + (await res.text()));
 }
 }
 // 删除讨论区
 async function deleteArea(areaKey) {
 if (!confirm('${t.delete_confirm}')) return;
 const res = await fetch('/admin/area/' + areaKey + '/delete', { method: 'POST' });
 if (res.ok) {
     showNotification('${t.notification_delete_success}');
   await fetchExtendedInfo();
 } else {
     showNotification('${t.notification_delete_failed}：' + (await res.text()));
 }
 }

 // 处理举报
 async function resolveReport(reportId) {
 const res = await fetch('/admin/reports/resolve/' + reportId, { method: 'POST' });
 if (res.ok) {
 showNotification('${t.notification_report_resolved}');
 await fetchExtendedInfo();
 } else {
 showNotification('${t.notification_toggle_failed}：' + (await res.text()));
 }
 }

 ${CLIENT_TOGGLE_JS(t)}
 </script>
 <!-- Turnstile 脚本已移到 <head>（turnstileHead），此处不再重复加载 -->
 </body>
 </html>
 `;
     return new Response(html, {
         headers: { "Content-Type": "text/html;charset=UTF-8",
             'Access-Control-Allow-Origin': '*',
             'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
             'Access-Control-Allow-Headers': 'Content-Type'
         }
     });
 }
 /** 返回管理员的「更详尽信息」(讨论区列表 + 举报列表) JSON */
 async function handleAdminExtendedInfo(request, env) {
     const cookie = parseCookie(request.headers.get("Cookie") || "");
     const authed = (cookie.auth === "1");
     if (!authed) {
         return new Response("Unauthorized", { status: 401 });
     }
     // 查询讨论区列表(包含评论数)
     const areasRes = await env.DB.prepare(`
SELECT
a.id,
a.name,
a.area_key,
a.intro,
a.hidden,
(SELECT COUNT(*) FROM comments c WHERE c.area_key = a.area_key) as comment_count
FROM comment_areas a
ORDER BY a.id DESC
`).all();
     const areas = areasRes.results || [];
     // 查询举报列表(关联评论信息)
     const reportsRes = await env.DB.prepare(`
SELECT
r.id,
r.comment_id,
r.reason,
r.created_at,
r.resolved,
c.content as comment_content
FROM reports r
LEFT JOIN comments c on c.id = r.comment_id
ORDER BY r.id DESC
`).all();
     const reports = reportsRes.results || [];
     return new Response(JSON.stringify({ areas, reports }), {
         status: 200,
         headers: { "Content-Type": "application/json;charset=UTF-8" }
     });
 }

 /** 管理员登录 */
 async function handleLogin(request, env) {
     try {
         const data = await request.json();
         const password = data.password || '';

         if (password === env.ADMIN_PASS) {
             // 密码正确 => 设置Cookie
             const res = new Response(JSON.stringify({ success: true }), {
                 headers: { 'Content-Type': 'application/json;charset=UTF-8' }
             });
             setCookie('auth', '1', res);
             return res;
         } else {
             return new Response(JSON.stringify({ success: false, message: '密码错误' }), {
                 status: 200,
                 headers: { 'Content-Type': 'application/json;charset=UTF-8' }
             });
         }
     } catch (err) {
         return new Response(JSON.stringify({ success: false, message: err.message }), {
             status: 400,
             headers: { 'Content-Type': 'application/json;charset=UTF-8' }
         });
     }
 }

 /** 管理员创建新的讨论区 */
 async function handleCreateCommentArea(request, env) {
     const cookie = parseCookie(request.headers.get("Cookie") || "");
     if (cookie.auth !== "1") {
         return new Response("Unauthorized", { status: 401 });
     }

     const formData = await request.formData();
     const name = String(formData.get('area_name') || '').trim();
     const key = String(formData.get('area_key') || '').trim();
     const intro = String(formData.get('intro') || '').trim();

     if (!name || !key) {
         return new Response("名称或key为空", { status: 400 });
     }
     // key 会出现在 URL、内联脚本和 onclick 里：只允许安全字符，从源头避免转义问题
     if (!/^[A-Za-z0-9_.\-\u4e00-\u9fa5]{1,64}$/.test(key)) {
         return new Response("Key 只能包含中英文、数字、点、下划线和短横线，长度 1-64", { status: 400 });
     }
     if (name.length > 120) return new Response("名称过长（最多 120 字）", { status: 400 });
     if (intro.length > 500) return new Response("介绍过长（最多 500 字）", { status: 400 });

     // area_key 上有 UNIQUE 约束：重复时 D1 会抛异常。不接住的话 Worker 直接 500，
     // 管理页只会看到 Cloudflare 的错误页，不知道是自己填了重复的 key。
     try {
         await env.DB.prepare(`
INSERT INTO comment_areas (name, area_key, intro) VALUES (?, ?, ?)
`).bind(name, key, intro).run();
     } catch (err) {
         const msg = String((err && err.message) || '');
         if (/UNIQUE/i.test(msg)) {
             return new Response('该讨论区 Key 已被占用，请换一个', { status: 409 });
         }
         return new Response('创建失败：' + (msg || '未知错误'), { status: 500 });
     }

     return new Response("OK", { status: 200 });
 }

 /** 展示单个讨论区页面（访客可见，若已隐藏则403） */
 async function handleCommentAreaPage(request, env, lang, theme) {
     const url = new URL(request.url);
      const areaKey = decodeURIComponent(url.pathname.replace(/^\/area\//, ''));
     const t = i18n[lang];
     const area = await env.DB.prepare(`
SELECT * FROM comment_areas WHERE area_key = ?
`).bind(areaKey).first();

     if (!area) {
         return new Response("讨论区不存在", { status: 404 });
     }
     if (area.hidden === 1) {
         // 如果讨论区已被隐藏，则访客不可访问
         return new Response("讨论区不可用", { status: 403 });
     }
   // 显示讨论区页面
 const html = `
 <!DOCTYPE html>
 <html lang="${lang}" data-theme="${theme}">
 <head>
 <title>${escapeHtml(area.name)}</title>
 ${HEAD_ASSETS}
 ${turnstileHead(env)}
 <style>${SHARED_CSS}</style>
 </head>
 <body data-theme="${theme}">
 <div class="page">
 <header class="reveal">
 <div class="top-actions">
 <button id="toggleTheme" class="btn btn-ghost" type="button">${theme === 'light' ? t.dark : t.light}</button>
 <button id="toggleLang" class="btn btn-ghost" type="button">${lang === 'zh-CN' ? 'EN' : '中文'}</button>
 </div>
 <div class="kicker">${t.comment_title} · Comments</div>
 <h1 class="display">${escapeHtml(area.name)}</h1>
 <p class="hint">${escapeHtml(area.intro)}</p>
 </header>

 <div class="show-comment-input reveal reveal-d1" id="showCommentInput">
 <button id="showInputBtn" class="btn btn-ghost" type="button">✎ ${t.show_comment_input}</button>
 </div>
 <div id="commentForm" class="form-group" style="display: none;">
     <textarea id="newComment" class="input" maxlength="2000" placeholder="${t.comment_placeholder}"></textarea>
     <div class="comment-action">
         <input type="hidden" id="parentId" value="0" />
         <div class="cf-challenge" data-sitekey="${env.TURNSTILE_SITEKEY || ''}" data-theme="auto" style="display:none;"></div>
         <div class="tooltip">
         <button id="submitBtn" class="btn btn-primary" type="button" disabled>${t.submit_comment_btn}
             <span class="tooltiptext" id="submitTooltip">${t.notification_missing_input}</span>
         </button>
         </div>
         <div class="comment-tip">${t.comment_tip}</div>
     </div>
 </div>

 <div class="comment-list reveal reveal-d2" id="commentList" aria-live="polite">${t.loading}</div>
 <!-- 通知 Toast -->
 <div id="notificationBar" class="notification-bar hidden" role="status">
     <span id="notificationText"></span>
     <button id="closeNotification" class="close-btn" type="button" aria-label="close">×</button>
 </div>
 <script>
 ${CLIENT_TOAST_JS(t)}
 let commentList =  document.getElementById('commentList');
 let comments = []; // 缓存评论数据
 async function loadComments() {
 commentList.textContent = '${t.loading}';
 let res;
 try {
   res = await fetch(location.pathname + '/comments');
 } catch (err) {
   /* 请求根本没到达服务器：给出可执行的提示，而不是永远停在“加载中” */
   console.warn('[cf-comment] 评论加载失败', err);
   commentList.textContent = '${t.load_failed}';
   return;
 }
 if (!res.ok) {
 commentList.textContent = '${t.notification_not_found}';
 return;
 }
 try {
   comments = await res.json();
 } catch (err) {
   commentList.textContent = '${t.load_failed}';
   return;
 }
 renderComments(comments);
 }
 // 将平面评论数据组装成树形结构
 function buildCommentTree(list) {
   const map = {};
     list.forEach(c => { map[c.id] = { ...c, replies: [] }; });
     const roots = [];
     list.forEach(c => {
         // 父评论可能已被隐藏或删除：这条回复仍要显示出来，不能让它在页面上凭空消失
         if (c.parent_id && c.parent_id !== 0 && map[c.parent_id]) {
             map[c.parent_id].replies.push(map[c.id]);
         } else {
             roots.push(map[c.id]);
         }
     });
     return roots;
 }
 // 判断是否登录管理员
 const authed = document.cookie.includes('auth=1');
 // 渲染评论树
 function renderComments(comments) {
 commentList.innerHTML = '';
 if (comments.length === 0) {
 commentList.innerHTML = \`<div class="empty-state"><div class="empty-mark">❝</div><div>${t.no_comments}</div></div>\`;
 return;
 }
 const tree = buildCommentTree(comments);
 tree.forEach(comment => {
     commentList.appendChild(renderCommentItem(comment));
 });
 }
 function renderCommentItem(comment) {
 const div = document.createElement('div');
 div.className = 'comment-item' + (comment.parent_id ? ' reply-item' : '');
 // 如果评论被隐藏
 if (comment.hidden === 1) {
 // 管理员可直接查看原文，普通用户默认折叠
 if (authed) {
     // 管理员视角: 可看到原文 + 「取消隐藏」操作
     div.innerHTML = \`
         <div class="hidden-tag">${t.comment_hidden} · ${t.admin_panel_title}</div>
         <div class="markdown-content markdown-body admin-view">\${comment.html_content}</div>
         <div class="comment-meta">
             <span class="cid">#\${comment.id}</span>
             <small class="time">\${escHtml(comment.created_at)}</small>
             <span class="act reply-btn" data-comment-id="\${comment.id}">${t.reply_btn}</span>
             <span class="act report-btn" onclick="reportComment(\${comment.id})">${t.report_comment}</span>
             <span class="act" onclick="toggleHideComment(\${comment.id})">${t.unhide}</span>
         </div>
     \`;
 } else {
     // 普通用户: 仅显示「此评论已被隐藏」，点击「查看」再展开
         div.innerHTML = \`
             <div class="hidden-comment-placeholder">
                 ${t.comment_hidden}
                   <span class="show-btn" onclick="toggleHiddenContent(this, \${comment.id})">${t.view_comment}</span>
             </div>
         <div class="hidden-content" style="display:none;">
                 <div class="markdown-content markdown-body">\${comment.html_content}</div>
             <div class="comment-meta">
                 <span class="cid">#\${comment.id}</span>
                 <small class="time">\${escHtml(comment.created_at)}</small>
                 <span class="act reply-btn" data-comment-id="\${comment.id}">${t.reply_btn}</span>
                 <span class="act report-btn" onclick="reportComment(\${comment.id})">${t.report_comment}</span>
             </div>
         </div>
         \`;
 }
 } else {
 // 未隐藏
     div.innerHTML = \`
         <div class="markdown-content markdown-body">\${comment.html_content}</div>
         <div class="comment-meta">
             \${comment.pinned ? \`<span class="pin-chip">${t.pin}</span>\` : ''}
             <span class="cid">#\${comment.id}</span>
             <small class="time">\${escHtml(comment.created_at)}</small>
             <span class="act reply-btn" data-comment-id="\${comment.id}">${t.reply_btn}</span>
             <span class="act report-btn" onclick="reportComment(\${comment.id})">${t.report_comment}</span>
             <span class="act like-btn\${comment.liked ? ' liked' : ''}" data-comment-id="\${comment.id}" onclick="likeComment(\${comment.id})">\${comment.liked ? '${t.liked}' : '${t.like}'}\${comment.likes > 0 ? \` (\${comment.likes})\` : ''}</span>
             \${authed ? \`<span class="act" onclick="toggleHideComment(\${comment.id})">${t.hide}</span><span class="act" onclick="togglePinComment(\${comment.id})">\${comment.pinned ? '${t.unpin}' : '${t.pin}'}</span>\` : ''}
         </div>
     \`;
 }
 // 若有子回复
 if (comment.replies && comment.replies.length > 0) {
     comment.replies.forEach(r => {
         div.appendChild(renderCommentItem(r));
     });
 }
 return div;
 }

 // 前端切换「已隐藏」评论的显示/折叠
 window.toggleHiddenContent = (trigger, commentId) => {
     const wrapper = trigger.closest('.hidden-comment-placeholder').nextElementSibling;
      if (!wrapper) return;
     const isHidden = (wrapper.style.display === 'none');
       wrapper.style.display = isHidden ? 'block' : 'none';
         trigger.textContent = isHidden ? '${t.collapse_comment}' : '${t.view_comment}';
 };

 // 切换单条评论隐藏(仅管理员)
 window.toggleHideComment = async (commentId) => {
     const res = await fetch('/admin/comment/' + commentId + '/toggleHide', { method: 'POST' });
     if (res.ok) {
         showNotification('${t.notification_comment_hidden_toggle}');
         // 局部更新
         const index = comments.findIndex(c => c.id === commentId);
         if (index !== -1) {
             comments[index].hidden = comments[index].hidden === 1 ? 0 : 1;
          }
         renderComments(comments);
     } else {
         showNotification('${t.notification_toggle_failed}：' + (await res.text()));
     }
 }
 // 切换单条评论置顶(仅管理员)
 window.togglePinComment = async (commentId) => {
     const res = await fetch('/admin/comment/' + commentId + '/togglePin', { method: 'POST' });
         if (res.ok) {
                 showNotification('${t.notification_toggle_success}');
                 // 局部更新
                 const index = comments.findIndex(c => c.id === commentId);
                 if (index !== -1) {
                         comments[index].pinned = comments[index].pinned === 1 ? 0 : 1;
                   }
                 renderComments(comments);
        } else {
             showNotification('${t.notification_toggle_failed}：' + (await res.text()));
        }
 }
 // 监听输入框
 const newCommentInput = document.getElementById('newComment');
   const submitButton = document.getElementById('submitBtn');
 const submitTooltip = document.getElementById('submitTooltip');
 const cfChallenge = document.querySelector('.cf-challenge');
              /* 性能优化：页面加载即后台预渲染（token 提前就绪），重复打开只显示不重建；
                提交成功后用 turnstile.reset 换新 token，不再整卡重渲染 */
             function renderChallenge(themeOverride) {
                 const challengeDiv = document.querySelector('.cf-challenge');
                 if (!challengeDiv) return;
                 const sitekey = '${env.TURNSTILE_SITEKEY || ''}';
                 if (!sitekey) return; /* 未配置 sitekey：不渲染也不拦截 */
                 if (window.__challengeWidget != null) { challengeDiv.style.display = 'block'; return; } /* 已渲染：直接复用，避免重复挑战 */
                 challengeDiv.style.display = 'block';
                 let tries = 0;
                 (function attempt() {
                     tries++;
                     if (window.turnstile) {
                         try {
                             window.__challengeWidget = turnstile.render(challengeDiv, {
                                 sitekey: sitekey,
                                 theme: themeOverride || 'auto',
                                 'error-callback': function() { showNotification('${t.turnstile_error}'); }
                             });
                         } catch (err) {
                             showNotification('${t.turnstile_failed}');
                         }
                     } else if (tries <= 50) {
                         setTimeout(attempt, 300);
                     } else {
                         showNotification('${t.turnstile_failed}');
                     }
                 })();
             }
             function resetChallenge() {
                 if (window.turnstile && window.__challengeWidget != null) {
                     turnstile.reset(window.__challengeWidget); /* 秒换新 token，不重建 iframe */
                 }
             }
             renderChallenge(); /* 页面加载即预渲染，用户点开输入框时 token 通常已就绪 */

 function checkFormValidity() {
     const needCaptcha = Boolean(cfChallenge.dataset.sitekey);
     if(newCommentInput.value.trim() && (!needCaptcha || cfChallenge.querySelector('[name="cf-turnstile-response"]')?.value)){
         submitButton.disabled = false;
         submitTooltip.style.visibility = 'hidden';
     } else {
         submitButton.disabled = true;
         submitTooltip.style.visibility = 'visible';
         if(!newCommentInput.value.trim()){
             submitTooltip.textContent = '${t.notification_comment_missing_content}';
         } else if(needCaptcha && !cfChallenge.querySelector('[name="cf-turnstile-response"]')?.value){
             submitTooltip.textContent = '${t.verification_required}';
         }
     }
 }

 newCommentInput.addEventListener('input', checkFormValidity);
 cfChallenge.addEventListener('DOMSubtreeModified', checkFormValidity);
 // 显示评论输入
     document.getElementById('showInputBtn').addEventListener('click', () => {
      document.getElementById('commentForm').style.display = 'flex';
      document.getElementById('showCommentInput').style.display = 'none';
          // 初始化 Turnstile
             const challengeDiv = document.querySelector('.cf-challenge');
              renderChallenge('auto');
 });
 // 启动回复
 document.addEventListener('click', e => {
     if (e.target && e.target.classList.contains('reply-btn')) {
         const commentId = e.target.dataset.commentId;
         document.getElementById('parentId').value = commentId;
         document.getElementById('commentForm').style.display = 'flex';
         document.getElementById('showCommentInput').style.display = 'none';
         document.getElementById('newComment').focus();
          // 初始化 Turnstile
             const challengeDiv = document.querySelector('.cf-challenge');
                 renderChallenge('auto');
     }
 });

 // 提交评论
 submitButton.addEventListener('click', async () => {
     const content = document.getElementById('newComment').value.trim();
     const parentId = document.getElementById('parentId').value || '0';
     if (!content) {
         showNotification('${t.notification_comment_missing_content}');
         return;
     }
     // Turnstile token
     const token = document.querySelector('[name="cf-turnstile-response"]')?.value || '';
     const formData = new FormData();
     formData.append('content', content);
     formData.append('parent_id', parentId);
     formData.append('cf-turnstile-response', token);

     // 防连点：提交期间按钮保持禁用，避免同一段内容发两遍
     if (submitButton.dataset.sending === '1') return;
     submitButton.dataset.sending = '1';
     submitButton.disabled = true;
     let res;
     try {
         res = await fetch(location.pathname + '/comment', { method: 'POST', body: formData });
     } catch (err) {
         showNotification('${t.notification_comment_submit_failed}：' + err.message);
         submitButton.dataset.sending = '0';
         submitButton.disabled = false;
         return;
     }
     submitButton.dataset.sending = '0';
     submitButton.disabled = false;
         if (res.ok) {
             document.getElementById('newComment').value = '';
             document.getElementById('parentId').value = '0';
         // 重新获取评论
           const res = await fetch(location.pathname + '/comments');
           if (!res.ok) {
             showNotification('${t.notification_comment_submit_failed}：' + (await res.text()));
           return;
       }
         comments = await res.json();
         renderComments(comments);

       // 隐藏并重置 Turnstile
       const challengeDiv = document.querySelector('.cf-challenge');
           challengeDiv.style.display = 'none';
           setTimeout(() => {
               resetChallenge();
               challengeDiv.style.display = 'block';
           }, 100);
         } else {
             showNotification('${t.notification_comment_submit_failed}：' + (await res.text()));
         }
 });
 // 点赞评论
 window.likeComment = async (commentId) => {
      const res = await fetch(location.pathname + '/comment/' + commentId + '/like', { method: 'POST' });
         if (res.ok) {
         // 计数以服务端为准：点赞是 toggle，同一访客再点即取消
         let data = null;
         try { data = await res.json(); } catch (e) {}
         const index = comments.findIndex(c => c.id === commentId);
             if (index !== -1) {
                 if (data && typeof data.likes === 'number') {
                     comments[index].liked = !!data.liked;
                     comments[index].likes = data.likes;
                 } else {
                     comments[index].liked = !comments[index].liked;
                     comments[index].likes = comments[index].liked ? comments[index].likes + 1 : Math.max(0, comments[index].likes - 1);
                 }
             }
           renderComments(comments);
     } else {
         showNotification('${t.notification_toggle_failed}：' + (await res.text()));
     }
 }
 // 举报评论
 window.reportComment = async (commentId) => {
 const reason = prompt('${t.report_comment}:');
 if (!reason) return;
 const formData = new FormData();
 formData.append('reason', reason);
 const res = await fetch(location.pathname + '/comment/' + commentId + '/report', {
     method: 'POST',
       body: formData
 });
 if (res.ok) {
     showNotification('${t.notification_report_success}');
 } else {
     showNotification('${t.notification_report_failed}：' + (await res.text()));
 }
 }

 // 初始加载评论
 loadComments();
 // 初始化主题和语言
 document.documentElement.setAttribute('data-theme', '${theme}');
 document.documentElement.lang = '${lang}';
 ${CLIENT_TOGGLE_JS(t)}
 </script>
 <!-- Turnstile 脚本已移到 <head>（turnstileHead），此处不再重复加载 -->
 </div>
 </body>
 </html>
 `;
     return new Response(html, {
         headers: { "Content-Type": "text/html;charset=UTF-8",
             'Access-Control-Allow-Origin': '*',
             'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
             'Access-Control-Allow-Headers': 'Content-Type'
         }
     });
 }

 /** 获取评论列表 (JSON) */
 async function handleGetComments(request, env) {
 const url = new URL(request.url);
 const areaKey = decodeURIComponent(url.pathname.replace(/^\/area\/|\/comments$/g, ''));
 // 检查讨论区是否隐藏
 const area = await env.DB.prepare("SELECT hidden FROM comment_areas WHERE area_key=?").bind(areaKey).first();
 if (!area) return new Response(JSON.stringify([]), { status: 200 });
 if (area.hidden === 1) {
     // 已隐藏 => 访客视角下, 可视为无评论
     return new Response(JSON.stringify([]), { status: 200 });
 }
 // hidden = 0：管理后台的"隐藏评论"必须对访客生效，否则隐藏操作形同虚设
 const res = await env.DB.prepare(`
 SELECT id, content, parent_id, created_at, hidden, likes, pinned
 FROM comments
 WHERE area_key = ? AND hidden = 0
 ORDER BY pinned DESC, likes DESC, created_at DESC
 `).bind(areaKey).all();
 const list = res.results || [];
 // 给每条评论加上一个 html_content 字段(渲染Markdown)
 list.forEach(c => {
     c.html_content = parseMarkdown(c.content);
     c.liked = false;
 });
 return new Response(JSON.stringify(list), {
     status: 200,
     headers: { "Content-Type": "application/json;charset=UTF-8",
         'Access-Control-Allow-Origin': '*',
         'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
         'Access-Control-Allow-Headers': 'Content-Type'
     }
 });
 }

 /** 发表评论(支持回复 + markdown) */
 async function handlePostComment(request, env) {
 const url = new URL(request.url);
 const areaKey = decodeURIComponent(url.pathname.replace(/^\/area\/|\/comment$/g, ''));
 const formData = await request.formData();
 // 去掉控制字符、统一换行；长度由服务端强制（前端 maxlength 可被绕过）
 const content = String(formData.get('content') || '')
     .replace(/\r\n?/g, '\n')
     .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
     .trim();
 let parentId = Number.parseInt(formData.get('parent_id') || '0', 10);
 if (!Number.isFinite(parentId) || parentId < 0) parentId = 0;
 const token = formData.get('cf-turnstile-response');

 if (!content) {
     return new Response("缺少评论内容", { status: 400 });
 }
 if (content.length > MAX_COMMENT_LENGTH) {
     return new Response(`评论内容过长（最多 ${MAX_COMMENT_LENGTH} 字）`, { status: 400 });
 }
 // Turnstile
 if (env.TURNSTILE_SECRET_KEY) {
     const verifyUrl = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
     const params = new URLSearchParams();
     params.append('secret', env.TURNSTILE_SECRET_KEY);
     params.append('response', token || '');
     const verifyRes = await fetch(verifyUrl, {
         method: 'POST',
         body: params,
         headers: { "Content-Type": "application/x-www-form-urlencoded" }
     });
     const verifyData = await verifyRes.json();
     if (!verifyData.success) {
         return new Response("Turnstile验证失败", { status: 403 });
     }
 }
 // 检查是否隐藏
 const area = await env.DB.prepare("SELECT hidden FROM comment_areas WHERE area_key=?").bind(areaKey).first();
 if (!area) {
     return new Response("讨论区不存在", { status: 404 });
 }
 if (area.hidden === 1) {
     return new Response("该讨论区不可用", { status: 403 });
 }
 // 回复必须指向同一讨论区里存在的评论。否则前端按 parent_id 组树时找不到父节点，
 // 这条回复会“发表成功”却永远不显示（历史上就这么丢过评论）。
 if (parentId) {
     const parent = await env.DB.prepare(
         "SELECT id, hidden FROM comments WHERE id=? AND area_key=?"
     ).bind(parentId, areaKey).first();
     if (!parent) {
         return new Response("要回复的评论不存在（可能已被删除或来自其他讨论区）", { status: 404 });
     }
     if (parent.hidden === 1) {
         return new Response("该评论已被隐藏，无法回复", { status: 403 });
     }
 }
 // 插入数据库 (默认 hidden=0, likes=0, pinned=0)
 await env.DB.prepare(`
 INSERT INTO comments (area_key, content, parent_id, hidden, likes, pinned) VALUES (?, ?, ?, 0, 0, 0)
 `).bind(areaKey, content, parentId).run();
 return new Response("OK", { status: 200 });
 }
  /** 访客指纹：用于"同一个人只能赞一次"。没有登录体系，用 IP + UA 近似。 */
  function voterFingerprint(request) {
      const ip = request.headers.get('CF-Connecting-IP') || '';
      const ua = request.headers.get('User-Agent') || '';
      const raw = ip + '|' + ua;
      // FNV-1a 32 位，足够做去重键，不需要密码学强度
      let h = 0x811c9dc5;
      for (let i = 0; i < raw.length; i++) {
          h ^= raw.charCodeAt(i);
          h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
      }
      return h.toString(36);
  }

  let likeSchemaReady = false;
  /** 点赞去重表按需创建，老部署不必手工改 schema。 */
  async function ensureLikeSchema(env) {
      if (likeSchemaReady) return;
      try {
          await env.DB.prepare(`CREATE TABLE IF NOT EXISTS comment_likes (
              comment_id INTEGER NOT NULL,
              voter TEXT NOT NULL,
              created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
              PRIMARY KEY (comment_id, voter)
          )`).run();
          likeSchemaReady = true;
      } catch (err) {
          // 同 isolate 并发首次点赞时可能撞车，忽略后由主流程兜底
      }
  }

  /** 喜欢评论：真正的 toggle（赞过再点即取消），计数以数据库为准 */
 async function handleLikeComment(request, env) {
 const match = request.url.match(/\/comment\/(\d+)\/like$/);
 if (!match) {
     return new Response("Invalid", { status: 400 });
 }
 const commentId = parseInt(match[1], 10);
 const comment = await env.DB.prepare("SELECT likes FROM comments WHERE id=?").bind(commentId).first();
 if (!comment) {
     return new Response("该评论不存在", { status: 404 });
 }
 await ensureLikeSchema(env);
 const voter = voterFingerprint(request);
 // 已赞过 → 这次是取消；没赞过 → 这次是点赞。
 // 计数只在去重表真正发生变化时调整，避免并发双击把 likes 加/减两次。
 const existing = await env.DB.prepare(
     "SELECT 1 AS x FROM comment_likes WHERE comment_id=? AND voter=?"
 ).bind(commentId, voter).first();
 let liked;
 if (existing) {
     const del = await env.DB.prepare("DELETE FROM comment_likes WHERE comment_id=? AND voter=?").bind(commentId, voter).run();
     liked = false;
     if (del && del.meta && del.meta.changes) {
         await env.DB.prepare("UPDATE comments SET likes = CASE WHEN likes > 0 THEN likes - 1 ELSE 0 END WHERE id=?").bind(commentId).run();
     }
 } else {
     const ins = await env.DB.prepare("INSERT OR IGNORE INTO comment_likes (comment_id, voter) VALUES (?, ?)").bind(commentId, voter).run();
     liked = true;
     if (ins && ins.meta && ins.meta.changes) {
         await env.DB.prepare("UPDATE comments SET likes = likes + 1 WHERE id=?").bind(commentId).run();
     }
 }
 const now = await env.DB.prepare("SELECT likes FROM comments WHERE id=?").bind(commentId).first();
 return new Response(JSON.stringify({ liked, likes: Number(now && now.likes) || 0 }), {
     status: 200,
     headers: { 'Content-Type': 'application/json;charset=UTF-8' }
 });
 }
 /** 举报评论 */
 async function handleReportComment(request, env) {
 const match = request.url.match(/\/comment\/(\d+)\/report$/);
 if (!match) {
     return new Response("Invalid", { status: 400 });
 }
 const commentId = parseInt(match[1], 10);
 const formData = await request.formData();
 const reason = String(formData.get('reason') || '')
     .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
     .trim();

 if (!reason) {
     return new Response("缺少举报理由", { status: 400 });
 }
 if (reason.length > MAX_REPORT_REASON) {
     return new Response(`举报理由过长（最多 ${MAX_REPORT_REASON} 字）`, { status: 400 });
 }
 // 检查评论是否存在
 const comment = await env.DB.prepare("SELECT id FROM comments WHERE id=?").bind(commentId).first();
 if (!comment) {
     return new Response("该评论不存在", { status: 404 });
 }
 // 写入reports
 await env.DB.prepare("INSERT INTO reports (comment_id, reason) VALUES (?, ?)").bind(commentId, reason).run();
 return new Response("OK", { status: 200 });
 }
 /** 删除讨论区 (管理员) */
 async function handleDeleteArea(areaKeyEncoded, request, env) {
     const cookie = parseCookie(request.headers.get("Cookie") || "");
     if (cookie.auth !== "1") {
         return new Response("Unauthorized", { status: 401 });
     }
     const areaKey = decodeURIComponent(areaKeyEncoded);
     // 先检查是否存在
     const area = await env.DB.prepare("SELECT id FROM comment_areas WHERE area_key=?").bind(areaKey).first();
     if (!area) {
         return new Response("讨论区不存在", { status: 404 });
     }
     // 删除操作：先删comments，再删自己
     await env.DB.prepare("DELETE FROM comments WHERE area_key=?").bind(areaKey).run();
     await env.DB.prepare("DELETE FROM comment_areas WHERE area_key=?").bind(areaKey).run();
     return new Response("OK", { status: 200 });
 }
 /** 切换讨论区隐藏状态 (管理员) */
 async function handleToggleHideArea(areaKeyEncoded, request, env) {
     const cookie = parseCookie(request.headers.get("Cookie") || "");
     if (cookie.auth !== "1") {
         return new Response("Unauthorized", { status: 401 });
     }
     const areaKey = decodeURIComponent(areaKeyEncoded);
     const area = await env.DB.prepare("SELECT hidden FROM comment_areas WHERE area_key=?").bind(areaKey).first();
     if (!area) {
         return new Response("讨论区不存在", { status: 404 });
     }
     const newHidden = area.hidden === 1 ? 0 : 1;
     await env.DB.prepare("UPDATE comment_areas SET hidden=? WHERE area_key=?").bind(newHidden, areaKey).run();
     return new Response("OK", { status: 200 });
 }
 /** 切换单条评论隐藏状态 (管理员) */
 async function handleToggleHideComment(commentId, request, env) {
 const cookie = parseCookie(request.headers.get("Cookie") || "");
 if (cookie.auth !== "1") {
     return new Response("Unauthorized", { status: 401 });
 }
 // 查询是否存在
 const comment = await env.DB.prepare("SELECT hidden FROM comments WHERE id=?").bind(commentId).first();
 if (!comment) {
     return new Response("该评论不存在", { status: 404 });
 }
 const newHidden = comment.hidden === 1 ? 0 : 1;
 await env.DB.prepare("UPDATE comments SET hidden=? WHERE id=?").bind(newHidden, commentId).run();
 return new Response("OK", { status: 200 });
 }
 /** 切换单条评论置顶状态 (管理员) */
 async function handleTogglePinComment(commentId, request, env) {
    const cookie = parseCookie(request.headers.get("Cookie") || "");
    if (cookie.auth !== "1") {
        return new Response("Unauthorized", { status: 401 });
    }
    // 查询是否存在
    const comment = await env.DB.prepare("SELECT pinned FROM comments WHERE id=?").bind(commentId).first();
    if (!comment) {
        return new Response("该评论不存在", { status: 404 });
    }
    const newPinned = comment.pinned === 1 ? 0 : 1;
    await env.DB.prepare("UPDATE comments SET pinned=? WHERE id=?").bind(newPinned, commentId).run();
    return new Response("OK", { status: 200 });
}
/** 处理举报 -> 标记已处理 */
async function handleResolveReport(reportId, request, env) {
    const cookie = parseCookie(request.headers.get("Cookie") || "");
    if (cookie.auth !== "1") {
        return new Response("Unauthorized", { status: 401 });
    }
    // 查询是否存在
    const rep = await env.DB.prepare("SELECT id FROM reports WHERE id=?").bind(reportId).first();
    if (!rep) {
        return new Response("该举报不存在", { status: 404 });
    }
    await env.DB.prepare("UPDATE reports SET resolved=1 WHERE id=?").bind(reportId).run();
    return new Response("OK", { status: 200 });
}
/** 处理切换语言 */
async function handleSetLang(request, env) {
    try {
        const data = await request.json();
        const lang = data.lang || 'en';
        const res = new Response(JSON.stringify({ success: true }), {
           headers: {
               'Content-Type': 'application/json;charset=UTF-8',
                'Access-Control-Allow-Origin': '*',
               'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
               'Access-Control-Allow-Headers': 'Content-Type'
           }
       });
       setCookie('lang', lang, res);
       return res;
   } catch (err) {
       return new Response(JSON.stringify({ success: false, message: err.message }), {
           status: 400,
           headers: {
               'Content-Type': 'application/json;charset=UTF-8',
                'Access-Control-Allow-Origin': '*',
               'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
               'Access-Control-Allow-Headers': 'Content-Type'
           }
       });
   }
}
/** 处理切换主题 */
async function handleSetTheme(request, env) {
   try {
       const data = await request.json();
       const theme = data.theme || 'dark';
       const res = new Response(JSON.stringify({ success: true }), {
           headers: {
                'Content-Type': 'application/json;charset=UTF-8',
                'Access-Control-Allow-Origin': '*',
               'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
               'Access-Control-Allow-Headers': 'Content-Type'
           }
       });
       setCookie('theme', theme, res);
       return res;
   } catch (err) {
       return new Response(JSON.stringify({ success: false, message: err.message }), {
           status: 400,
           headers: {
               'Content-Type': 'application/json;charset=UTF-8',
                'Access-Control-Allow-Origin': '*',
               'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
               'Access-Control-Allow-Headers': 'Content-Type'
           }
       });
   }
}
