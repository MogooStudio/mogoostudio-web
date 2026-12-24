import type { Locale, Translation } from './locales';
import { extensionName } from './x-mini-player';

const en = {
  contents: 'On this page', scenes: 'How it works', install: 'Install', help: 'FAQ',
  title: 'From your feed to a floating window',
  examples: [
    ['Keep reading while you watch', 'Start a video on X. Click the small window icon near the top right, then switch tabs. Keep the original post open.'],
    ['Switch from landscape to portrait', 'Click the icon on another video in the same tab. The first clip returns to its post and the player adjusts to the next one.'],
    ['Watch on a second screen', 'With an extended desktop, the extension tries to place the player in the lower right of another display. It reuses the window when possible.'],
  ],
  demoNote: 'The demo at the top uses your browser’s built-in Picture-in-Picture. Automatic screen placement requires the extension.',
  stepNames: ['Open Edge Add-ons', 'Add the extension', 'Play a video on X'],
  issues: 'Report a problem', top: 'Back to demo',
  questions: [
    ['Do I need an account or subscription?', `${extensionName} requires no separate account or subscription. X may ask you to sign in to see some posts.`],
    ['Why can’t I see the window icon?', 'Reload the X tab after installation and start playback. The icon moves left or down to avoid other controls. Dismiss any overlay and scroll the video fully into view.'],
    ['Why did the player close while I was scrolling?', 'X sometimes removes older posts from the feed. The player uses the original video, so removing the post can stop playback. Open the post in its own tab for longer videos.'],
    ['What does the display permission allow?', 'The extension uses display work areas and window dimensions to place the player. It does not capture your screen. Page interactions and video state stay in memory on your device.'],
    ['Why did the player stay on my main display?', 'Check that your displays are extended rather than mirrored. When the extension cannot identify a unique floating window, the browser controls placement. You can drag the player to your preferred screen.'],
  ],
};

export const guideCopy = {
  en,
  'zh-cn': {
    contents: '本页导航', scenes: '使用场景', install: '安装指南', help: '常见问题',
    title: '从时间线到小窗',
    examples: [
      ['边看视频，边读下一条', '在 X 播放视频，点右上角的小窗图标。保留原帖所在的标签页，切到其他页面也能接着看。'],
      ['横屏换竖屏，一点就切换', '在同一标签页点另一条视频的小窗图标。上一条视频回到原帖，小窗随新视频调整比例。'],
      ['把视频留在另一块屏幕', '使用扩展桌面时，插件会尝试把小窗移到另一块显示器的右下角。切换视频时尽量复用同一个窗口。'],
    ],
    demoNote: '页面顶部的演示使用浏览器自带的画中画。自动移到副屏需要安装插件。',
    stepNames: ['打开 Edge 加载项商店', '添加到 Edge', '回到 X 播放视频'],
    issues: '反馈问题', top: '回到演示',
    questions: [
      ['需要注册或订阅吗？', `使用 ${extensionName} 无需另行注册或订阅。部分帖子需要登录 X 才能观看。`],
      ['为什么看不到小窗按钮？', '安装后先刷新 X 页面并播放视频。右上角有其他控件时，按钮会往左或往下避让。试试关闭遮挡视频的弹窗，再把视频完整滚进视野。'],
      ['为什么往下滚动后小窗关了？', '小窗播放的是原帖里的视频。滚动较远时，X 可能把旧帖子从页面移除，播放也会随之结束。看长视频时，可以把原帖单独开在一个标签页里。'],
      ['插件读取显示器信息做什么？', '插件根据显示器可用区域、窗口尺寸和位置放置小窗，不会截取屏幕。视频状态和页面操作只在本机内存中处理。'],
      ['双屏时，为什么小窗还在主屏？', '请确认系统使用的是扩展桌面。如果两块屏幕显示相同内容，或插件无法唯一识别小窗，位置就由浏览器决定。你也可以手动拖动窗口。'],
    ],
  },
  'zh-tw': {
    contents: '本頁導覽', scenes: '使用情境', install: '安裝指南', help: '常見問題',
    title: '從動態消息到小視窗',
    examples: [
      ['邊看影片，邊讀下一篇', '在 X 播放影片，按右上角的小視窗圖示。保留原貼文所在的分頁，切到其他頁面也能繼續看。'],
      ['橫式換直式，一鍵切換', '在同一分頁按另一部影片的小視窗圖示。上一部影片會回到原貼文，小視窗會配合新影片調整比例。'],
      ['在另一個螢幕上播放', '使用延伸桌面時，擴充功能會嘗試將小視窗移到另一個螢幕的右下角。切換影片時會盡量沿用同一個視窗。'],
    ],
    demoNote: '頁面頂端的示範使用瀏覽器內建的子母畫面。自動移到另一個螢幕需要安裝擴充功能。',
    stepNames: ['開啟 Edge 附加元件商店', '新增至 Edge', '回到 X 播放影片'],
    issues: '回報問題', top: '回到示範',
    questions: [
      ['需要註冊或訂閱嗎？', `使用 ${extensionName} 無須另設帳號或訂閱。部分貼文需要登入 X 才能觀看。`],
      ['為什麼看不到小視窗按鈕？', '安裝後請重新整理 X 頁面並播放影片。右上角有其他控制項時，按鈕會向左或向下移。請關閉遮住影片的對話框，再捲動至可看見完整影片的位置。'],
      ['為什麼捲動後小視窗關閉了？', '小視窗播放的是原貼文中的影片。往下捲動一段距離後，X 可能會移除舊貼文，播放也會結束。觀看長影片時，可以在新分頁開啟原貼文。'],
      ['為什麼要讀取顯示器資訊？', '擴充功能會依照螢幕可用區域、視窗尺寸和位置放置小視窗，不會擷取螢幕畫面。影片狀態和頁面操作只在本機記憶體中處理。'],
      ['為什麼小視窗還在主螢幕？', '請確認系統使用延伸桌面。如果螢幕顯示相同內容，或無法唯一識別小視窗，位置會由瀏覽器決定。你也可以自行拖曳視窗。'],
    ],
  },
  ja: {
    contents: 'ページ内メニュー', scenes: '使い方', install: 'インストール', help: 'よくある質問',
    title: 'タイムラインから小窓へ',
    examples: [
      ['動画を見ながら次の投稿を読む', 'X で動画を再生し、右上の小窓アイコンをクリック。元の投稿のタブを開いたままにすれば、別のページでも続きを見られます。'],
      ['横長から縦長へ切り替える', '同じタブで別の動画の小窓アイコンをクリック。前の動画は元の投稿に戻り、小窓の比率が新しい動画に合わせて変わります。'],
      ['もう一台のモニターで見る', '拡張デスクトップでは、別の画面の右下に小窓を移動します。動画の切り替え時は可能な限り同じウィンドウを使います。'],
    ],
    demoNote: 'ページ冒頭のデモはブラウザーの標準機能を使います。別の画面への自動移動には拡張機能が必要です。',
    stepNames: ['Edge アドオンを開く', 'Edge に追加する', 'X で動画を再生する'],
    issues: '問題を報告', top: 'デモに戻る',
    questions: [
      ['登録や課金は必要ですか？', '専用アカウントの登録や定期購入は不要です。一部の投稿には X へのログインが必要です。'],
      ['小窓ボタンが見つかりません。', 'インストール後に X を再読み込みし、動画を再生します。ほかの操作ボタンを避けて左や下に移動する場合があります。ダイアログを閉じ、動画全体を表示してください。'],
      ['スクロールすると小窓が閉じるのはなぜですか？', '小窓は投稿内の動画を再生します。X が古い投稿をページから削除すると再生も終了します。長い動画は別のタブで投稿を開いてください。'],
      ['画面情報は何に使われますか？', '小窓の配置に画面の作業領域やウィンドウの位置、サイズを使います。画面の撮影はしません。再生状態や操作は端末のメモリ内でのみ処理します。'],
      ['もう一台の画面に移動しません。', '画面を複製せず拡張しているか確認してください。小窓を特定できない場合はブラウザーが位置を決めます。手動で移動することもできます。'],
    ],
  },
  ko: {
    contents: '페이지 목차', scenes: '사용 방법', install: '설치 안내', help: '자주 묻는 질문',
    title: '타임라인에서 작은 창으로',
    examples: [
      ['영상을 보면서 다음 글 읽기', 'X에서 영상을 재생하고 오른쪽 위의 작은 창 아이콘을 누르세요. 원래 탭을 열어 두면 다른 탭에서도 계속 볼 수 있어요.'],
      ['가로 영상에서 세로 영상으로', '같은 탭의 다른 영상에서 작은 창 아이콘을 누르세요. 이전 영상은 원래 게시물로 돌아가고 작은 창은 새 영상에 맞춰 비율이 바뀝니다.'],
      ['다른 모니터에서 보기', '화면 확장 모드에서는 작은 창을 다른 모니터의 오른쪽 아래로 옮깁니다. 영상을 바꿀 때는 가능하면 같은 창을 사용합니다.'],
    ],
    demoNote: '페이지 상단의 데모는 브라우저의 기본 기능을 사용합니다. 다른 모니터로 자동 이동하려면 확장 프로그램이 필요합니다.',
    stepNames: ['Edge 추가 기능 열기', 'Edge에 추가', 'X에서 동영상 재생하기'],
    issues: '문제 신고', top: '데모로 돌아가기',
    questions: [
      ['가입이나 구독이 필요한가요?', '별도 가입이나 구독이 필요 없습니다. 일부 게시물은 X 로그인이 필요합니다.'],
      ['작은 창 버튼이 보이지 않아요.', '설치 후 X를 새로 고치고 동영상을 재생하세요. 다른 버튼이 있으면 왼쪽이나 아래로 이동합니다. 팝업을 닫고 영상 전체가 보이도록 스크롤하세요.'],
      ['스크롤하면 왜 작은 창이 닫히나요?', '작은 창에서는 원래 게시물의 영상을 재생합니다. X가 화면에서 오래된 게시물을 제거하면 재생이 끝날 수 있습니다. 긴 영상은 별도 탭에서 게시물을 여세요.'],
      ['디스플레이 정보는 어디에 사용하나요?', '작은 창을 배치할 때 화면 작업 영역과 창 크기, 위치를 사용합니다. 화면을 캡처하지 않습니다. 재생 상태와 조작 정보는 기기 메모리에서만 처리합니다.'],
      ['왜 기본 모니터에 창이 뜨나요?', '디스플레이가 복제 대신 확장으로 설정되었는지 확인하세요. 작은 창을 구별할 수 없으면 브라우저가 위치를 정합니다. 직접 창을 옮길 수도 있습니다.'],
    ],
  },
  es: {
    contents: 'En esta página', scenes: 'Cómo funciona', install: 'Instalación', help: 'Preguntas frecuentes',
    title: 'De la cronología a una ventana flotante',
    examples: [
      ['Lee sin perderte el vídeo', 'Reproduce un vídeo en X y pulsa el icono de ventana de la esquina superior derecha. Cambia de pestaña sin cerrar la publicación original.'],
      ['De horizontal a vertical', 'Pulsa el icono de otro vídeo en la misma pestaña. El anterior vuelve a su publicación y la ventana se ajusta al nuevo formato.'],
      ['Mira en otra pantalla', 'Con el escritorio extendido, la extensión intenta colocar el vídeo abajo a la derecha en otra pantalla. Reutiliza la ventana siempre que puede.'],
    ],
    demoNote: 'La demo al inicio de la página utiliza el reproductor del navegador. Instala la extensión para mover la ventana automáticamente a otra pantalla.',
    stepNames: ['Abre la tienda de Edge', 'Añade la extensión', 'Reproduce un vídeo en X'],
    issues: 'Informar de un problema', top: 'Volver a la demo',
    questions: [
      ['¿Necesito una cuenta o suscripción?', 'No necesitas otra cuenta ni una suscripción. X puede pedirte que inicies sesión para ver algunas publicaciones.'],
      ['¿Dónde está el botón de ventana?', 'Recarga X tras instalar la extensión e inicia la reproducción. El botón se desplaza a la izquierda o hacia abajo para evitar otros controles. Cierra los diálogos y desplázate hasta ver todo el vídeo.'],
      ['¿Por qué se cierra la ventana al desplazarme?', 'La ventana reproduce el vídeo original. Si X retira la publicación de la página, la reproducción puede terminar. Para vídeos largos, abre la publicación en otra pestaña.'],
      ['¿Por qué necesita acceso a las pantallas?', 'Para colocar la ventana se usan las áreas de trabajo, posiciones y tamaños de las ventanas. No se captura la pantalla. El estado del vídeo y las interacciones se procesan en la memoria de tu dispositivo.'],
      ['¿Por qué se queda el vídeo en la pantalla principal?', 'Comprueba que el escritorio esté extendido. Si las pantallas están duplicadas o no se puede identificar la ventana, el navegador decide dónde abrirla. También puedes arrastrarla.'],
    ],
  },
} satisfies Record<Locale, Translation<typeof en>>;
