import type { Locale } from './locales';

type Policy = { date: string; usage: string; video: string; displays: string; control: string; data: string; stop: string; support: string; contact: string };

export const extensionName = 'Mogoo Mini Player for X';

export const playerPrivacy = {
  'en': {
    date: '24 December 2026',
    usage: 'What the extension uses',
    video: `On HTTPS pages at x.com and twitter.com, ${extensionName} checks video elements, playback, layout and nearby controls to place the button and play the selected video. Clicks, pointer movements, scrolling and resizing help it respond. Browser language determines the messages shown.`,
    displays: 'On extended desktops, Edge’s system.display and windows APIs provide screen work areas and window bounds. The local service worker uses these to position the player. This does not capture your screen or determine your geographic location.',
    control: 'Storage and control',
    data: 'The extension works in memory on your device. It saves no videos, personal data, viewing history or activity logs and sends none of this information to MogooStudio or third parties. It has no ads or analytics. It does not sell data or use it for profiling, credit or lending decisions.',
    stop: 'Close the player to stop floating playback. Close the X tab to clear temporary page state. To stop the extension, disable or remove it at edge://extensions and reload or close open X tabs. MogooStudio holds no user records from the extension to retrieve or delete.',
    support: 'Support and other services',
    contact: 'X delivers media directly. The extension does not proxy these requests. If you email support, we receive your address and message to respond. Please omit sensitive information and private post links. We will update this page and date if our practices change.',
  },
  'zh-cn': {
    date: '2026 年 12 月 24 日',
    usage: '插件使用哪些信息',
    video: `${extensionName} 在 x.com 和 twitter.com 的 HTTPS 页面上识别视频、播放状态、页面布局和附近控件，放置小窗按钮并播放选定的视频。插件响应点击、指针移动、滚动和窗口大小变化，根据浏览器语言显示提示。`,
    displays: '使用扩展桌面时，插件通过 Edge 的 system.display 和窗口接口读取显示器工作区和窗口位置、尺寸，由本机后台服务定位小窗。插件不会截屏或获取地理位置。',
    control: '存储与控制',
    data: '插件只在本机内存中处理上述信息，不保存视频、个人数据、观看历史或操作日志，不向 MogooStudio 或第三方传输这些信息。插件不接入广告或统计服务，不出售数据，也不将数据用于用户画像、信用评估或贷款。',
    stop: '关闭小窗即可停止悬浮播放，关闭 X 标签页可释放临时页面状态。要停用插件，请在 edge://extensions 禁用或移除它，并刷新或关闭已打开的 X 标签页。MogooStudio 未留存来自插件、可供查询或删除的用户记录。',
    support: '支持与其他服务',
    contact: '视频由 X 直接提供，插件不代理这些请求。若你主动发送邮件，我们会收到邮箱地址和邮件内容，用于回复你的请求。请勿附上敏感信息或私密帖子链接。如信息处理方式有变，我们会更新本页和日期。',
  },
  'zh-tw': {
    date: '2026 年 12 月 24 日',
    usage: '擴充功能使用哪些資訊',
    video: `${extensionName} 在 x.com 和 twitter.com 的 HTTPS 網頁上辨識影片、播放狀態、版面及附近的控制項，放置小視窗按鈕並播放選定的影片。擴充功能會回應點擊、指標移動、捲動與視窗大小變化，依瀏覽器語言顯示提示。`,
    displays: '使用延伸桌面時，擴充功能透過 Edge 的 system.display 和視窗介面讀取螢幕工作區與視窗位置、大小，由本機背景服務定位小視窗。不會擷取螢幕或取得地理位置。',
    control: '儲存與控制',
    data: '擴充功能只在裝置記憶體中處理上述資訊，不儲存影片、個人資料、觀看紀錄或操作日誌，不向 MogooStudio 或第三方傳送這些資訊。不含廣告或分析服務，不出售資料，也不用於使用者剖析、信用評估或貸款。',
    stop: '關閉小視窗即可停止浮動播放，關閉 X 分頁可清除暫存狀態。請在 edge://extensions 停用或移除擴充功能，並重新整理或關閉已開啟的 X 分頁。MogooStudio 沒有來自擴充功能的使用者紀錄可供查詢或刪除。',
    support: '支援與其他服務',
    contact: '影片由 X 直接提供，擴充功能不代理這些請求。若你寄送電子郵件，我們會收到電子郵件地址與內容以便回覆。請勿附上敏感資訊或私人貼文連結。若處理方式變更，我們會更新本頁與日期。',
  },
  'ja': {
    date: '2026年12月24日',
    usage: '拡張機能が使用する情報',
    video: `${extensionName} は x.com と twitter.com の HTTPS ページで動画、再生状態、レイアウト、周囲の操作要素を確認し、ボタンを配置して選択された動画を再生します。クリック、ポインター移動、スクロール、サイズ変更に反応し、ブラウザーの言語で案内を表示します。`,
    displays: '拡張デスクトップでは Edge の system.display とウィンドウ API で画面の作業領域とウィンドウの位置や大きさを取得し、端末内のバックグラウンド処理で小窓を配置します。画面の撮影や地理的位置の特定は行いません。',
    control: '保存と管理',
    data: '処理は端末のメモリ内で行います。動画、個人情報、視聴履歴、操作ログを保存せず、MogooStudio や第三者にも送信しません。広告や分析機能はなく、データの販売、プロファイリング、信用評価、融資への利用は行いません。',
    stop: '小窓を閉じると小窓再生が止まり、X のタブを閉じると一時状態が消えます。停止するには edge://extensions で無効化または削除し、X のタブを再読み込みするか閉じてください。MogooStudio に開示・削除対象となる拡張機能の記録はありません。',
    support: 'サポートと外部サービス',
    contact: '動画は X から直接配信され、拡張機能は通信を中継しません。お問い合わせ時は返信のためメールアドレスと本文を受け取ります。機密情報や非公開投稿のリンクは送らないでください。取り扱いが変わる場合はこのページと日付を更新します。',
  },
  'ko': {
    date: '2026년 12월 24일',
    usage: '확장 프로그램이 사용하는 정보',
    video: `${extensionName}는 x.com과 twitter.com의 HTTPS 페이지에서 동영상, 재생 상태, 레이아웃과 주변 컨트롤을 확인하여 버튼을 배치하고 선택한 영상을 재생합니다. 클릭, 포인터 이동, 스크롤, 크기 변경에 반응하며 브라우저 언어에 따라 안내를 표시합니다.`,
    displays: '확장 데스크톱에서는 Edge의 system.display 및 창 API로 모니터 작업 영역과 창 위치 및 크기를 확인해 로컬 백그라운드 서비스에서 작은 창을 배치합니다. 화면을 캡처하거나 지리적 위치를 파악하지 않습니다.',
    control: '저장 및 제어',
    data: '기기 메모리에서만 처리하며 영상, 개인정보, 시청 기록 및 활동 로그를 저장하거나 MogooStudio 또는 제삼자에게 보내지 않습니다. 광고나 분석 서비스가 없으며 데이터를 판매하거나 프로파일링, 신용 평가, 대출에 사용하지 않습니다.',
    stop: '작은 창을 닫으면 창 재생이 중지되고 X 탭을 닫으면 임시 상태가 사라집니다. edge://extensions에서 확장 프로그램을 사용 중지하거나 삭제한 후 X 탭을 새로 고치거나 닫으세요. MogooStudio에는 조회하거나 삭제할 확장 프로그램 사용자 기록이 없습니다.',
    support: '지원 및 외부 서비스',
    contact: 'X가 영상을 직접 제공하며 확장 프로그램은 이를 중계하지 않습니다. 이메일 문의 시 답변에 필요한 주소와 내용을 받습니다. 민감한 정보나 비공개 게시물 링크를 제외해 주세요. 처리 방식이 바뀌면 이 페이지와 날짜를 갱신합니다.',
  },
  'es': {
    date: '24 de diciembre de 2026',
    usage: 'Datos que utiliza la extensión',
    video: `En páginas HTTPS de x.com y twitter.com, ${extensionName} detecta vídeos, estado de reproducción, diseño y controles cercanos para colocar el botón y reproducir el vídeo elegido. Responde a clics, movimientos del puntero, desplazamientos y cambios de tamaño. Los avisos usan el idioma del navegador.`,
    displays: 'En escritorios extendidos, las API system.display y de ventanas de Edge proporcionan las áreas de trabajo y la posición y tamaño de las ventanas al servicio local para colocar el reproductor. No captura la pantalla ni determina la ubicación geográfica.',
    control: 'Almacenamiento y control',
    data: 'La extensión procesa los datos en la memoria del dispositivo. No guarda vídeos, datos personales ni historiales de reproducción o actividad, ni los envía a MogooStudio o a terceros. No incluye publicidad ni analítica. No vende datos ni los usa para crear perfiles o tomar decisiones crediticias o de préstamo.',
    stop: 'Cierra la ventana para detener la reproducción flotante y la pestaña de X para borrar el estado temporal. Para desactivar o eliminar la extensión, abre edge://extensions y después recarga o cierra las pestañas de X. MogooStudio no conserva registros de la extensión que puedas consultar o borrar.',
    support: 'Soporte y otros servicios',
    contact: 'X proporciona los vídeos directamente. La extensión no intermedia las solicitudes. Si nos escribes, recibimos tu dirección y mensaje para responderte. Omite información sensible y enlaces a publicaciones privadas. Actualizaremos la página y la fecha si cambian estas prácticas.',
  },
} satisfies Record<Locale, Policy>;
