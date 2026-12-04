import { DEMOS, SITE } from '../data/demos.js';
import { bi, esc } from './ui.js';

function dialog(id, title, content) {
  return `<dialog id="${id}" closedby="any" aria-labelledby="${id}-title" class="studio-dialog">
    <h1 id="${id}-title">${title}</h1>
    ${content}
    <form method="dialog"><button class="btn btn-ghost" autofocus>${bi('Close', '关闭')}</button></form>
  </dialog>`;
}

export function renderStudioDialogs(includeLabs) {
  const development = dialog('in-development', bi('In Development', '正在开发中'), `
    <p class="dialog-subject" data-dialog-subject>${bi('Dev Journal', '开发日志')}</p>
    <p data-development-note="journal">${bi('The Dev Journal is coming soon. Check back for notes on how we build our games.', '开发日志即将上线，欢迎回来看看我们是怎么做游戏的。')}</p>
    <div data-development-note="game" hidden>
      <p>${bi('This game is currently in development. While we build it, try our two playable 3D worlds right in your browser:', '这款游戏正在开发中。等待期间，欢迎先在浏览器直接试玩我们已上线的两款 3D 游戏：')}</p>
      <div class="btn-row dialog-links">
        <a class="btn btn-primary btn-sm" href="/games/chengdu-roam/">▶ ${bi('Chengdu Roam', '蓉城漫游')}</a>
        <a class="btn btn-ghost btn-sm" href="/games/sky-haven/">▶ ${bi('Sky Haven', '云端像素物语')}</a>
      </div>
    </div>`);
  const community = dialog('community-updates', bi('Community & Updates', '社区与动态'), `
    <p>${bi('Our Discord server is launching soon. In the meantime, follow the RSS feed for studio news or find us on GitHub.', '我们的 Discord 服务器即将开放。现在可以订阅 RSS 获取工作室动态，或在 GitHub 上找到我们。')}</p>
    <div class="btn-row dialog-links">
      <a class="btn btn-primary" href="/feed.xml">${bi('Subscribe via RSS', '订阅 RSS')}</a>
      <a class="btn btn-ghost" href="${esc(SITE.githubOrg)}" target="_blank" rel="noopener">GitHub ↗</a>
    </div>`);
  const labs = includeLabs ? dialog('mini-labs', bi('Mini Labs', '迷你实验室'), `
    <ul class="lab-list">${DEMOS.filter((demo) => demo.kind === 'external').map((demo) => `
      <li><a href="${esc(demo.externalUrl)}" target="_blank" rel="noopener">${bi(demo.titleEn, demo.titleZh)} <span aria-hidden="true">↗</span></a></li>`).join('')}
    </ul>`) : '';
  return development + community + labs;
}
