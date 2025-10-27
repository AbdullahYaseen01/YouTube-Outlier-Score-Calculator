export interface Video {
  title: string;
  views: string;
  viewsNumber: number;
  uploadDate: string;
  index: number;
  element?: HTMLElement;
}

export interface OutlierScore {
  video: Video;
  score: number;
}

