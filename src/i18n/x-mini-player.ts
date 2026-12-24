import type { Locale, Translation } from './locales';

export const extensionName = 'Mogoo Mini Player for X';

export const edgeStoreUrl = 'https://microsoftedge.microsoft.com/addons/detail/dcknnkbjlkkkdabklgaefkojmjfdjhge';

const en = {
  intro: 'Watch videos from X in a floating window while you browse. Switch clips in a click or move playback to a second screen.',
  alt: 'Picture-in-picture button in the top right of a video on X',
  type: 'Extension', status: 'Available now', get: 'Get for Edge', demo: 'Try picture-in-picture', exit: 'Exit picture-in-picture',
  swap: 'Switch videos', guide: 'Installation guide', privacy: 'Privacy', back: 'Try the demo',
  steps: [
    'Open the store listing in desktop Microsoft Edge. Check that the publisher is MogooStudio.',
    'Select Get, then confirm Add extension in the browser.',
    'Reload X, start a video and click the window icon near its top right. Keep the original tab open.',
  ],
  coast: 'Lighthouse on the coast', alps: 'Cable car in the Alps',
  play: 'Play', pause: 'Pause', seek: 'Playback position', expand: 'Full screen', shrink: 'Exit full screen',
  fallback: 'Picture-in-picture is unavailable here. Try the demo in desktop Edge.',
  error: 'The video could not play. Reload the page to try again.',
};

export const playerCopy = {
  en,
  'zh-cn': {
    intro: '把 X 视频放进置顶小窗，边看边浏览。点一下就能切换视频，接上双屏还能在另一块屏幕上继续看。',
    alt: 'X 视频右上角的画中画按钮',
    type: '插件', status: '已发布', get: '在 Edge 中获取', demo: '体验画中画', exit: '退出画中画',
    swap: '切换视频', guide: '安装指南', privacy: '隐私政策', back: '返回体验',
    steps: [
      '用桌面版 Microsoft Edge 打开商店页面，确认发布者为 MogooStudio。',
      '点击“获取”，在浏览器弹窗中确认添加扩展。',
      '刷新 X 页面，播放视频，点击视频右上角的小窗图标。播放时请保留原标签页。',
    ],
    coast: '海岸灯塔', alps: '雪山缆车',
    play: '播放', pause: '暂停', seek: '播放进度', expand: '全屏', shrink: '退出全屏',
    fallback: '当前环境无法打开画中画，请使用桌面版 Edge 体验。', error: '视频无法播放，请刷新页面重试。',
  },
  'zh-tw': {
    intro: '把 X 影片放進置頂小視窗，邊看邊瀏覽。按一下就能切換影片，使用雙螢幕時還能在另一個螢幕上繼續看。',
    alt: 'X 影片右上角的子母畫面按鈕',
    type: '擴充功能', status: '已發佈', get: '在 Edge 中取得', demo: '體驗子母畫面', exit: '退出子母畫面',
    swap: '切換影片', guide: '安裝指南', privacy: '隱私權政策', back: '返回體驗',
    steps: [
      '用電腦版 Microsoft Edge 開啟商店頁面，確認發行者為 MogooStudio。',
      '點選「取得」，在瀏覽器彈出視窗中確認新增擴充功能。',
      '重新整理 X 頁面，播放影片，按一下影片右上角的小視窗圖示。播放時請保留原分頁。',
    ],
    coast: '海岸燈塔', alps: '雪山纜車',
    play: '播放', pause: '暫停', seek: '播放進度', expand: '全螢幕', shrink: '離開全螢幕',
    fallback: '此環境無法使用子母畫面，請改用桌面版 Edge。', error: '無法播放影片，請重新整理頁面再試一次。',
  },
  ja: {
    intro: 'X の動画を小窓で見ながら、ほかのページを閲覧。ワンクリックで動画を切り替えたり、別のモニターで続きを見たりできます。',
    alt: 'X の動画の右上にあるピクチャーインピクチャーボタン',
    type: '拡張機能', status: '公開中', get: 'Edge で入手', demo: '小窓で再生', exit: '小窓を閉じる',
    swap: '動画を切り替える', guide: 'インストール方法', privacy: 'プライバシー', back: 'デモに戻る',
    steps: [
      'デスクトップ版 Microsoft Edge でストアを開き、発行元が MogooStudio であることを確認します。',
      '「入手」を選び、拡張機能の追加を確認します。',
      'X を再読み込みし、動画を再生して右上の小窓アイコンをクリックします。元のタブは開いたままにします。',
    ],
    coast: '海辺の灯台', alps: '雪山のゴンドラ',
    play: '再生', pause: '一時停止', seek: '再生位置', expand: '全画面表示', shrink: '全画面表示を終了',
    fallback: 'ここでは小窓を開けません。デスクトップ版 Edge でお試しください。', error: '再生できません。ページを再読み込みしてください。',
  },
  ko: {
    intro: '다른 페이지를 보면서도 X 동영상을 작은 창으로 계속 시청하세요. 클릭 한 번으로 영상을 바꾸거나 다른 모니터에서 이어 볼 수 있습니다.',
    alt: 'X 동영상 오른쪽 위의 화면 속 화면 버튼',
    type: '확장 프로그램', status: '출시됨', get: 'Edge에서 받기', demo: '작은 창으로 보기', exit: '작은 창 닫기',
    swap: '동영상 전환', guide: '설치 안내', privacy: '개인정보 처리방침', back: '데모로 돌아가기',
    steps: [
      '데스크톱 Microsoft Edge에서 스토어 페이지를 열고 게시자가 MogooStudio인지 확인하세요.',
      '받기를 선택한 다음 확장 프로그램 추가를 확인하세요.',
      'X 페이지를 새로 고치고 동영상을 재생한 후 오른쪽 위의 작은 창 아이콘을 누릅니다. 원래 탭은 열어 두세요.',
    ],
    coast: '해안 등대', alps: '알프스 케이블카',
    play: '재생', pause: '일시 중지', seek: '재생 위치', expand: '전체 화면', shrink: '전체 화면 종료',
    fallback: '여기에서는 작은 창을 열 수 없습니다. 데스크톱 Edge에서 시도해 보세요.', error: '동영상을 재생할 수 없습니다. 페이지를 새로 고치세요.',
  },
  es: {
    intro: 'Sigue viendo vídeos de X en una ventana flotante mientras navegas. Cambia de vídeo con un clic o llévalo a otra pantalla.',
    alt: 'Botón de imagen en imagen en la esquina superior derecha de un vídeo de X',
    type: 'Extensión', status: 'Disponible', get: 'Obtener para Edge', demo: 'Probar miniventana', exit: 'Cerrar miniventana',
    swap: 'Cambiar vídeo', guide: 'Guía de instalación', privacy: 'Privacidad', back: 'Volver a la demo',
    steps: [
      'Abre la ficha en Microsoft Edge para escritorio y comprueba que el editor sea MogooStudio.',
      'Selecciona Obtener y confirma que quieres agregar la extensión.',
      'Recarga X, reproduce un vídeo y pulsa el icono de ventana en la parte superior derecha. Mantén abierta la pestaña original.',
    ],
    coast: 'Faro en la costa', alps: 'Teleférico en los Alpes',
    play: 'Reproducir', pause: 'Pausar', seek: 'Posición', expand: 'Pantalla completa', shrink: 'Salir de pantalla completa',
    fallback: 'Aquí no se puede abrir la miniventana. Prueba en Edge para escritorio.', error: 'No se pudo reproducir el vídeo. Vuelve a cargar la página.',
  },
} satisfies Record<Locale, Translation<typeof en>>;
