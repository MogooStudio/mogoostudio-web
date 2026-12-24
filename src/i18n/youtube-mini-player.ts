import type { Locale, Translation } from './locales';

export const youtubeName = 'Mogoo Mini Player for YouTube';
export const youtubePlatform = 'Chrome / Edge';

const en = {
  status: 'Not yet listed', guide: 'How to use', alt: 'Blue picture-in-picture button beside the full-screen control',
  intro: 'Keep a YouTube video in view while you take notes or switch tabs. Click the blue window next to full screen to float the video above other apps.',
  note: 'Try the built-in browser player above. The extension is not yet available in stores.',
  fallback: 'Try the demo in desktop Chrome or Edge with Picture-in-Picture enabled.',
  steps: [
    ['Find the button', 'With the extension enabled, play a video on desktop YouTube. Move the pointer over the player and look just left of full screen.'],
    ['Keep watching', 'Click the white frame with a blue window. Keep the original tab open while you switch apps.'],
    ['Return to the video', 'Close the floating window or use the exit button on the original page. Navigating to another video or starting an ad may close the window.'],
  ],
  questions: [
    ['Where is the button on Shorts?', 'On an active Short without desktop controls, look in the upper right. Previews, ads and videos that block Picture-in-Picture have no button.'],
    ['Can I use a second monitor?', 'On an extended desktop the extension tries to place the window at the bottom right of another screen. If it cannot identify the window, the browser chooses the position, as it does in this demo.'],
    ['Which controls travel with the video?', 'Site menus and caption overlays stay on the page. With focus on the fallback player, press Space to play or pause, M to mute, and ← or → to skip five seconds.'],
  ],
};

export const youtubeCopy = {
  en,
  'zh-cn': {
    status: '未上架', guide: '使用指南', alt: '全屏键左侧的蓝色画中画按钮',
    intro: '在 YouTube 全屏键左侧点一下蓝色小窗按钮，让视频悬浮在其他应用上方。切换标签页、查资料或记笔记时也能继续看。',
    note: '上方演示使用浏览器自带的画中画功能。插件尚未在商店上架。',
    fallback: '请在桌面版 Chrome 或 Edge 中启用画中画后重试。',
    steps: [
      ['找到小窗按钮', '启用插件后，在桌面版 YouTube 播放视频。将鼠标移入播放器，在底部控制栏找到全屏键。'],
      ['打开画中画', '点击全屏键左边白框中的蓝色小窗。保留原标签页，就可以切到其他应用继续观看。'],
      ['回到原播放器', '关闭小窗，或在原页面点击退出按钮。切换视频或开始播放广告时，小窗可能自动关闭。'],
    ],
    questions: [
      ['Shorts 的按钮在哪里？', '正在播放的 Shorts 如果没有桌面控制栏，按钮会出现在右上角。首页预览、广告和禁止画中画的视频不显示入口。'],
      ['可以在副屏上播放吗？', '使用扩展桌面时，插件会尝试把小窗放到另一块屏幕右下角。如果无法准确识别窗口，位置就由浏览器决定。网页演示也由浏览器决定位置。'],
      ['小窗里可以用哪些控件？', '字幕图层和网站菜单会留在原页面。使用备用控制栏时，先点击小窗画面使其获得焦点，再按空格播放或暂停、M 切换静音、左右方向键后退或前进 5 秒。'],
    ],
  },
  'zh-tw': {
    status: '尚未上架', guide: '使用指南', alt: '全螢幕按鈕左側的藍色子母畫面按鈕',
    intro: '點一下 YouTube 全螢幕按鈕左側的藍色小視窗，讓影片浮在其他應用程式上方。切換分頁、查資料或記筆記時也能繼續看。',
    note: '上方示範使用瀏覽器內建的子母畫面功能。擴充功能尚未在商店上架。',
    fallback: '請在電腦版 Chrome 或 Edge 啟用子母畫面後再試一次。',
    steps: [
      ['找到小視窗按鈕', '啟用擴充功能後，在電腦版 YouTube 播放影片。將滑鼠移到播放器上，在底部控制列找到全螢幕按鈕。'],
      ['開啟子母畫面', '點選全螢幕按鈕左邊白框中的藍色小視窗。保留原分頁，切換至其他應用程式時也能繼續觀看。'],
      ['回到原播放器', '關閉小視窗，或在原頁面點選退出按鈕。切換影片或開始播放廣告時，小視窗可能自動關閉。'],
    ],
    questions: [
      ['Shorts 的按鈕在哪裡？', '正在播放的 Shorts 若沒有電腦版控制列，按鈕會出現在右上角。首頁預覽、廣告和禁止子母畫面的影片不會顯示按鈕。'],
      ['可以在第二個螢幕播放嗎？', '使用延伸桌面時，擴充功能會嘗試將小視窗放在另一個螢幕的右下角。無法辨識視窗時，位置由瀏覽器決定，網頁示範亦然。'],
      ['小視窗支援哪些控制項？', '字幕圖層和網站選單會留在原頁面。使用備用控制列時，將焦點移到小視窗，按空白鍵播放或暫停、M 切換靜音、左右方向鍵倒轉或快轉 5 秒。'],
    ],
  },
  ja: {
    status: 'ストア未公開', guide: '使い方', alt: '全画面ボタンの左にある青い小窓ボタン',
    intro: 'YouTube の全画面ボタンの左にある青い小窓をクリック。タブを切り替えたり、メモを取ったりしながら、ほかのアプリの手前で動画を再生できます。',
    note: '上のデモではブラウザー標準の小窓再生を使います。拡張機能はまだストアで公開されていません。',
    fallback: 'パソコン版 Chrome または Edge でピクチャーインピクチャーを有効にしてください。',
    steps: [
      ['ボタンを探す', '拡張機能を有効にしてパソコン版 YouTube で動画を再生し、ポインターを合わせて下部の操作バーを表示します。'],
      ['小窓で再生する', '全画面ボタンの左にある白枠の青い小窓をクリックします。ほかのアプリに切り替えても元のタブは開いたままにします。'],
      ['元の画面に戻る', '小窓を閉じるか、元のページの終了ボタンを押します。動画の切り替えや広告の開始時に小窓が閉じることがあります。'],
    ],
    questions: [
      ['ショート動画のボタンはどこですか？', '再生中のショートに操作バーがない場合は右上に表示されます。プレビュー、広告、小窓再生が禁止された動画には表示されません。'],
      ['別のモニターで再生できますか？', '拡張デスクトップでは別の画面の右下への配置を試みます。小窓を特定できない場合やこのデモではブラウザーが位置を決めます。'],
      ['小窓で使える操作は？', '字幕レイヤーやメニューは元のページに残ります。代替プレーヤーにフォーカスがあるときは、スペースで再生と一時停止、M で消音、左右キーで 5 秒ずつ移動できます。'],
    ],
  },
  ko: {
    status: '스토어 미등록', guide: '사용 방법', alt: '전체 화면 버튼 왼쪽의 파란 화면 속 화면 버튼',
    intro: 'YouTube 전체 화면 버튼 왼쪽의 파란 창을 누르세요. 탭을 전환하거나 메모를 할 때도 다른 앱 위에 영상을 띄워 계속 볼 수 있습니다.',
    note: '위 데모는 브라우저의 기본 화면 속 화면 기능을 사용합니다. 확장 프로그램은 아직 스토어에 등록되지 않았습니다.',
    fallback: '데스크톱 Chrome 또는 Edge에서 화면 속 화면을 켜고 다시 시도하세요.',
    steps: [
      ['버튼 찾기', '확장 프로그램을 켜고 데스크톱 YouTube에서 영상을 재생하세요. 플레이어에 마우스를 올리면 하단에 제어 막대가 나타납니다.'],
      ['작은 창으로 보기', '전체 화면 버튼 왼쪽에 있는 흰 테두리의 파란 창을 누르세요. 다른 앱으로 전환해도 원래 탭은 열어 두세요.'],
      ['원래 화면으로 돌아가기', '작은 창을 닫거나 원래 페이지의 종료 버튼을 누르세요. 동영상을 바꾸거나 광고가 시작되면 창이 닫힐 수 있습니다.'],
    ],
    questions: [
      ['Shorts 버튼은 어디에 있나요?', '재생 중인 Shorts에 제어 막대가 없으면 오른쪽 위에 표시됩니다. 미리보기, 광고 및 화면 속 화면이 차단된 영상에는 표시되지 않습니다.'],
      ['두 번째 모니터에서 볼 수 있나요?', '확장 데스크톱에서는 다른 화면 오른쪽 아래로 창을 옮기려고 시도합니다. 창을 식별할 수 없거나 이 데모를 이용하면 브라우저가 위치를 정합니다.'],
      ['작은 창에서 어떤 조작을 할 수 있나요?', '자막 레이어와 메뉴는 원래 페이지에 남습니다. 대체 플레이어에 초점이 있을 때 스페이스바로 재생 및 일시 정지, M으로 음소거 전환, 좌우 방향키로 5초 이동이 가능합니다.'],
    ],
  },
  es: {
    status: 'Aún sin publicar', guide: 'Cómo se usa', alt: 'Botón azul de miniventana a la izquierda de la pantalla completa',
    intro: 'Pulsa el icono azul junto al botón de pantalla completa de YouTube. El vídeo queda sobre las demás aplicaciones mientras tomas notas o cambias de pestaña.',
    note: 'La demo usa la función de imagen en imagen del navegador. La extensión aún no está en las tiendas.',
    fallback: 'Activa la función de imagen en imagen en Chrome o Edge para ordenador.',
    steps: [
      ['Localiza el botón', 'Con la extensión activa, reproduce un vídeo de YouTube en el ordenador. Pasa el puntero por el vídeo para ver la barra inferior.'],
      ['Abre la miniventana', 'Pulsa la ventana azul con marco blanco a la izquierda de pantalla completa. Deja abierta la pestaña original al cambiar de aplicación.'],
      ['Vuelve al reproductor', 'Cierra la ventana o pulsa el botón de salida de la página original. La ventana puede cerrarse al cambiar de vídeo o al empezar un anuncio.'],
    ],
    questions: [
      ['¿Dónde está el botón en Shorts?', 'En un Short activo sin barra de controles aparece arriba a la derecha. Se oculta en vistas previas, anuncios y vídeos que bloquean la imagen en imagen.'],
      ['¿Puedo usar un segundo monitor?', 'En un escritorio extendido, la extensión intenta colocar la ventana abajo a la derecha en otra pantalla. Si no puede identificarla, el navegador decide la posición, como en esta demo.'],
      ['¿Qué controles hay en la ventana?', 'Los menús y las capas de subtítulos se quedan en la página. Con el reproductor alternativo enfocado, pulsa Espacio para reproducir o pausar, M para silenciar y las flechas para saltar cinco segundos.'],
    ],
  },
} satisfies Record<Locale, Translation<typeof en>>;
