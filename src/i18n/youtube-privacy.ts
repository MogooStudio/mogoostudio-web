import type { Locale, Translation } from './locales';
import { youtubeName } from './youtube-mini-player';

const en = {
  date: '24 December 2026',
  video: `${youtubeName} runs only on top-level HTTPS pages at youtube.com and www.youtube.com. It uses the player layout, video dimensions, playback state and nearby controls to place the button and control Picture-in-Picture. It responds to clicks, hovering, scrolling, navigation and playback events. The browser language determines the messages shown.`,
  displays: 'On extended desktops, system.display and the browser windows API provide display work areas, window size, position and always-on-top status. The extension uses these locally to identify and place the floating window. It does not capture your screen or determine your geographic location.',
  data: 'The extension processes this information in memory on your device. It saves no videos, viewing history or activity logs and sends none of this information to the developer or third parties. It uses no ads, analytics or remote code.',
  stop: 'Close the floating window to exit Picture-in-Picture. Close the original tab to release temporary page state. After disabling or removing the extension, reload open YouTube pages.',
  contact: 'YouTube delivers the video under Google’s privacy policy. If you contact support, we use your email address and message to reply. Please omit sensitive information and private video links.',
};

export const youtubePrivacy = {
  en,
  'zh-cn': {
    date: '2026 年 12 月 24 日',
    video: `${youtubeName} 只在 youtube.com 和 www.youtube.com 的 HTTPS 顶层页面运行。插件读取播放器布局、视频尺寸、播放状态和附近控件的位置，响应点击、悬停、滚动、页面切换和播放事件，用于放置按钮和控制画中画。提示语言由浏览器语言决定。`,
    displays: '使用扩展桌面时，插件通过 system.display 和浏览器窗口 API 在本机读取显示器工作区、窗口位置、尺寸和置顶状态，用于识别并放置小窗。插件不截屏，也不获取地理位置。',
    data: '插件仅在本机内存中处理这些信息，不保存视频、观看历史或操作日志，不向开发者或第三方发送这些数据，也不使用广告、统计或远程代码。',
    stop: '关闭小窗可退出画中画，关闭原标签页可释放临时页面状态。停用或移除插件后，请刷新已打开的 YouTube 页面。',
    contact: '视频由 YouTube 提供，适用 Google 隐私政策。如通过邮件联系支持，我们会使用你的邮箱地址和邮件内容回复问题。请勿发送敏感信息或非公开视频链接。',
  },
  'zh-tw': {
    date: '2026 年 12 月 24 日',
    video: `${youtubeName} 只在 youtube.com 和 www.youtube.com 的 HTTPS 頂層網頁運作。擴充功能會讀取播放器版面、影片尺寸、播放狀態和附近控制項的位置，並回應點擊、滑鼠停留、捲動、頁面切換和播放事件，以放置按鈕及控制子母畫面。提示語言由瀏覽器語言決定。`,
    displays: '使用延伸桌面時，擴充功能透過 system.display 和瀏覽器視窗 API 在本機讀取螢幕工作區、視窗位置、大小及置頂狀態，以辨識及放置小視窗。擴充功能不會擷取螢幕或取得地理位置。',
    data: '擴充功能只在本機記憶體處理這些資訊，不儲存影片、觀看記錄或操作紀錄，不將資料傳送給開發者或第三方，也不使用廣告、分析工具或遠端程式碼。',
    stop: '關閉小視窗可退出子母畫面，關閉原分頁可清除暫存狀態。停用或移除擴充功能後，請重新整理已開啟的 YouTube 網頁。',
    contact: '影片由 YouTube 提供，適用 Google 隱私權政策。如透過電子郵件聯絡支援團隊，我們會使用你的電子郵件地址與信件內容回覆。請勿傳送敏感資訊或非公開影片連結。',
  },
  ja: {
    date: '2026年12月24日',
    video: `${youtubeName} は youtube.com と www.youtube.com の HTTPS の最上位ページでのみ動作します。プレーヤーの配置、動画サイズ、再生状態、周囲の操作部の位置を取得し、クリック、ホバー、スクロール、ページ移動、再生イベントに応じてボタンを配置し、小窓再生を制御します。表示言語はブラウザーの設定に従います。`,
    displays: '拡張デスクトップでは system.display とブラウザーのウィンドウ API から画面の作業領域、ウィンドウの位置、サイズ、最前面の状態を取得し、端末内で小窓を識別して配置します。画面の撮影や地理的位置の取得は行いません。',
    data: '拡張機能は端末のメモリ内でのみ処理し、動画、視聴履歴、操作ログを保存せず、これらの情報を開発者や第三者に送信しません。広告、分析ツール、リモートコードは使用しません。',
    stop: '小窓を閉じると小窓再生が終了し、元のタブを閉じると一時状態が解放されます。拡張機能を無効化または削除した後は、開いている YouTube ページを再読み込みしてください。',
    contact: '動画は YouTube が配信し、Google のプライバシーポリシーが適用されます。お問い合わせにはメールアドレスと本文を使用して返信します。機密情報や非公開動画のリンクは送らないでください。',
  },
  ko: {
    date: '2026년 12월 24일',
    video: `${youtubeName}는 youtube.com 및 www.youtube.com의 최상위 HTTPS 페이지에서만 작동합니다. 버튼 배치와 화면 속 화면 제어를 위해 플레이어 배치, 영상 크기, 재생 상태와 주변 컨트롤 위치를 확인하고 클릭, 마우스 올리기, 스크롤, 페이지 이동 및 재생 이벤트에 반응합니다. 안내 언어는 브라우저 설정을 따릅니다.`,
    displays: '확장 데스크톱에서는 system.display와 브라우저 창 API를 통해 화면 작업 영역, 창 위치, 크기, 항상 위 상태를 기기에서 처리해 작은 창을 식별하고 배치합니다. 화면을 캡처하거나 지리적 위치를 확인하지 않습니다.',
    data: '확장 프로그램은 기기 메모리에서만 정보를 처리합니다. 동영상, 시청 기록, 활동 로그를 저장하지 않으며 이 정보를 개발자나 제삼자에게 전송하지 않습니다. 광고, 분석 도구, 원격 코드를 사용하지 않습니다.',
    stop: '작은 창을 닫으면 화면 속 화면이 종료되고 원래 탭을 닫으면 임시 상태가 해제됩니다. 확장 프로그램을 사용 중지하거나 삭제한 후 열려 있는 YouTube 페이지를 새로 고치세요.',
    contact: '영상은 YouTube에서 제공하며 Google 개인정보처리방침이 적용됩니다. 이메일 문의 시 주소와 내용을 답변에 사용합니다. 민감한 정보나 비공개 영상 링크는 보내지 마세요.',
  },
  es: {
    date: '24 de diciembre de 2026',
    video: `${youtubeName} solo funciona en páginas HTTPS de nivel superior de youtube.com y www.youtube.com. Para colocar el botón y controlar la miniventana, utiliza la disposición del reproductor, el tamaño del vídeo, el estado de reproducción y la posición de los controles cercanos. Responde a clics, al paso del puntero, al desplazamiento, a la navegación y a la reproducción. El idioma del navegador determina los mensajes.`,
    displays: 'En escritorios extendidos, usa system.display y la API de ventanas del navegador para identificar y colocar la miniventana según el área de trabajo, la posición, el tamaño y el estado de siempre visible. El proceso es local. No captura la pantalla ni determina la ubicación geográfica.',
    data: 'La extensión procesa estos datos en la memoria del dispositivo. No guarda vídeos, historial de visualización ni registros de actividad y no envía estos datos al desarrollador ni a terceros. No usa anuncios, herramientas de análisis ni código remoto.',
    stop: 'Cierra la miniventana para salir y la pestaña original para liberar el estado temporal. Tras desactivar o quitar la extensión, recarga las páginas de YouTube abiertas.',
    contact: 'YouTube proporciona el vídeo conforme a la política de privacidad de Google. Si escribes a soporte, usamos tu dirección y el mensaje para responder. Evita incluir información sensible o enlaces a vídeos privados.',
  },
} satisfies Record<Locale, Translation<typeof en>>;
