import Dexie, { Table } from 'dexie';

export interface Sermon {
  id?: number;
  title: string;
  pastor: string;
  date: string;
  url: string;
  duration: string;
  isDownloaded: number; // 0 or 1
  localBlob?: Blob;
  size?: number;
}

export class SermonDatabase extends Dexie {
  sermons!: Table<Sermon>;

  constructor() {
    super('SermonDatabase');
    this.version(1).stores({
      sermons: '++id, title, pastor, date, url, isDownloaded'
    });
  }
}

export const db = new SermonDatabase();
