import type { QiankunAppInfo } from '/#/type/system/app';
import { AppStatusEnum } from '@/enums';
import { race } from '@/utils/url';
import { LoadableApp, MicroApp, type MicroAppStateActions, loadMicroApp } from 'qiankun';
import { assign, forEach, isEmpty } from 'lodash-es';
import { enum2Bool, map2Record } from '@/utils/common';

export type QiankunAppLifecyle =
  | 'beforeLoad'
  | 'beforeMount'
  | 'afterMount'
  | 'beforeUnmount'
  | 'afterUnmount'
  | 'error';

export type QiankunAppInst = MicroApp;

export class QiankunApp {
  // props
  private _info: QiankunAppInfo;
  private _status: AppStatusEnum;
  private _url?: string;
  private _data: Recordable;
  private _instance?: QiankunAppInst;
  private _timeout = 10000;
  private _handlers = new Map<QiankunAppLifecyle, Fn<LoadableApp<Recordable>>[]>();
  private _cache: Map<string, any> = new Map();

  // constructor
  constructor(info: QiankunAppInfo) {
    this._info = info;
    this._status = AppStatusEnum.UNLOAD;
    this._data = {};
  }

  // getters
  get info(): QiankunAppInfo {
    return this._info;
  }
  get data(): Recordable {
    return this._data;
  }
  get status(): AppStatusEnum {
    return this._status;
  }
  get url(): string {
    return this._url || '';
  }
  get timout(): number {
    return this._timeout;
  }
  get handlers(): Map<QiankunAppLifecyle, Fn<LoadableApp<Recordable>>[]> {
    return this._handlers;
  }
  get cache(): Recordable {
    return map2Record(this._cache);
  }

  // setters
  set info(info: QiankunAppInfo) {
    this._info = info;
  }
  set data(data: Recordable) {
    this._data = assign({}, data);
  }
  set status(status: AppStatusEnum) {
    this._status = status;
  }
  set url(url: string) {
    this._url = url;
  }
  set timeout(timoeut: number) {
    this._timeout = timoeut;
  }

  private getHandler(lifecycle: QiankunAppLifecyle) {
    return this._handlers.get(lifecycle);
  }

  private async selectUrl() {
    this._status = AppStatusEnum.CHECKING;
    const urls = this.info.urls;
    if (isEmpty(urls)) {
      this._status = AppStatusEnum.ERROR;
      throw new Error('[AppManager]: Urls required');
    }
    const accessUrl = (await race(urls!, this.timeout))?.url;
    if (!accessUrl) {
      this._status = AppStatusEnum.ERROR;
      throw new Error('[AppManager]: No access url');
    }
    this._status = AppStatusEnum.READY;
    this.url = accessUrl;
    return accessUrl;
  }

  addEventListener(lifecycle: QiankunAppLifecyle, handler: Fn<LoadableApp<Recordable>>) {
    if (!this.getHandler(lifecycle)) this._handlers.set(lifecycle, [handler]);
    else this.getHandler(lifecycle)?.push(handler);
  }

  removeEventListener(lifecycle: QiankunAppLifecyle, handler: Fn<LoadableApp<Recordable>>) {
    const handlers = this.getHandler(lifecycle);
    handlers?.splice(
      handlers.findIndex((el) => el === handler),
      1
    );
  }

  async register(testUrl = false) {
    if (testUrl) await this.selectUrl();
    return this;
  }

  async load(container: string, data: Recordable, actions: MicroAppStateActions) {
    if (!this._url) await this.selectUrl();

    if (this._url) {
      assign(this._data, data);
      this._data['parentActions'] = actions;
      const instance = loadMicroApp(
        {
          name: this._info.name,
          entry: this._url,
          container,
          props: this._data,
        },
        {
          prefetch: false,
          sandbox: {
            strictStyleIsolation: enum2Bool(this._info.strictStyleIsolation),
            experimentalStyleIsolation: enum2Bool(this._info.experimentalStyleIsolation),
          },
        },
        {
          beforeLoad: [
            (app: LoadableApp<Recordable>): any => {
              forEach(this.getHandler('beforeLoad'), (fn) => fn(app));
            },
          ],
          beforeMount: [
            (app: LoadableApp<Recordable>): any => {
              forEach(this.getHandler('beforeMount'), (fn) => fn(app));
            },
          ],
          afterMount: [
            (app: LoadableApp<Recordable>): any => {
              forEach(this.getHandler('afterMount'), (fn) => fn(app));
            },
          ],
          beforeUnmount: [
            (app: LoadableApp<Recordable>): any => {
              forEach(this.getHandler('beforeUnmount'), (fn) => fn(app));
            },
          ],
          afterUnmount: [
            (app: LoadableApp<Recordable>): any => {
              forEach(this.getHandler('afterUnmount'), (fn) => fn(app));
            },
          ],
        }
      );
      this._instance = instance;
    }
  }

  async unload() {
    const status = this._instance?.getStatus();
    if (status === 'MOUNTED') {
      this._instance?.unmount();
    }
  }

  addCache(record: Recordable) {
    forEach(record, (value, key) => {
      this._cache.set(key, value);
    });
  }

  deleteCache(key?: string) {
    if (key) this._cache.delete(key);
    else this._cache.clear();
  }

  getCache(key?: string) {
    if (key) return this._cache.get(key);
    else return this.cache;
  }
}