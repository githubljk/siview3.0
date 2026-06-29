import type { MicroAppInfo } from '/#/type/system/app';
import microApp, {
  EventCenterForMicroApp,
  renderApp,
  unmountApp,
  reload,
} from '@micro-zoe/micro-app';
import { AppStatusEnum } from '@/enums';
import { race } from '@/utils/url';
import { assign, camelCase, flow, forEach, isEmpty, isEqual, reduce, upperFirst } from 'lodash-es';
import { enum2Bool, map2Record } from '@/utils/common';

export type MicroAppLifecyle =
  | 'created'
  | 'beforemount'
  | 'mounted'
  | 'unmount'
  | 'error'
  | 'beforeshow'
  | 'aftershow'
  | 'afterhidden';

export class MicroApp {
  // props
  private _info: MicroAppInfo;
  private _status: AppStatusEnum;
  private _url?: string;
  private _data: Recordable = {};
  private _timeout = 10000;
  private _eventHandlers = new Map<MicroAppLifecyle, Fn<CustomEvent>[]>();
  private _dataHandlers: Fn<Recordable>[] = [];
  private _cache: Map<string, any> = new Map();

  // constructor
  constructor(info: MicroAppInfo) {
    this._info = info;
    this._status = AppStatusEnum.UNLOAD;
  }

  // getters
  get info(): MicroAppInfo {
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
  get handlers(): Map<MicroAppLifecyle, Fn<CustomEvent>[]> {
    return this._eventHandlers;
  }
  get cache(): Recordable {
    return map2Record(this._cache);
  }

  // setters
  set info(info: MicroAppInfo) {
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

  private getEventHandler(lifecycle: MicroAppLifecyle) {
    return this._eventHandlers.get(lifecycle);
  }

  private async selectUrl() {
    this._status = AppStatusEnum.CHECKING;
    const urls = this.info.urls;
    if (isEmpty(urls)) {
      this._status = AppStatusEnum.ERROR;
      throw new Error('urls required');
    }
    const accessUrl = (await race(urls!, this.timeout))?.url;
    if (!accessUrl) {
      this._status = AppStatusEnum.ERROR;
      throw new Error('no access url');
    }
    this._status = AppStatusEnum.READY;
    this.url = accessUrl;
    return accessUrl;
  }

  private setupApi() {
    const appName = this._info?.name;
    const apiKey = flow(camelCase, upperFirst, (s: string) => `$${s}`)(appName);
    window[`${apiKey}`] = new EventCenterForMicroApp(appName);
  }

  async register(testUrl = false) {
    if (testUrl) await this.selectUrl();
    this.setupApi();
    return this;
  }

  async load(container: string, data: Recordable) {
    if (!this._url) await this.selectUrl();
    if (this._url) {
      this.setupApi();
      this.setDataListener();
      this._data = data;
      const success = await renderApp({
        name: this._info.name,
        container,
        url: this._url,
        inline: enum2Bool(this._info.inline),
        destroy: enum2Bool(this._info.destroy),
        'disable-scopecss': enum2Bool(this._info.disableScopecss),
        'disable-sandbox': enum2Bool(this._info.disableSandbox),
        ssr: enum2Bool(this._info?.ssr),
        'keep-alive': enum2Bool(this._info.keepAlive),
        'shadow-dom': enum2Bool(this._info.shadowDom),
        iframe: enum2Bool(this._info.iframe),
        'clear-data': true,
        data,
        lifeCycles: {
          created: (e: CustomEvent) => {
            forEach(this.getEventHandler('created'), (fn) => fn(e));
          },
          beforemount: (e: CustomEvent) => {
            forEach(this.getEventHandler('beforemount'), (fn) => fn(e));
          },
          mounted: (e: CustomEvent) => {
            forEach(this.getEventHandler('mounted'), (fn) => fn(e));
          },
          unmount: (e: CustomEvent) => {
            this.clearDataListener();
            forEach(this.getEventHandler('unmount'), (fn) => fn(e));
          },
          error: (e: CustomEvent) => {
            forEach(this.getEventHandler('error'), (fn) => fn(e));
          },
          beforeshow: (e: CustomEvent) => {
            forEach(this.getEventHandler('beforeshow'), (fn) => fn(e));
          },
          aftershow: (e: CustomEvent) => {
            forEach(this.getEventHandler('aftershow'), (fn) => fn(e));
          },
          afterhidden: (e: CustomEvent) => {
            forEach(this.getEventHandler('afterhidden'), (fn) => fn(e));
          },
        },
      });
      if (!success) throw new Error('Failed to create MicroApp, appName: ' + this._info.name);
    }
  }

  private setDataListener() {
    microApp.addDataListener(
      this._info.name,
      (data: Recordable) => {
        const updateData = reduce(
          data,
          (acc, curr, key) => {
            if (!isEqual(curr, this._data[`${key}`])) {
              acc[`${key}`] = curr;
              this._data[`${key}`] = curr;
            }
            return acc;
          },
          {} as Recordable
        );
        forEach(this._dataHandlers, (fn) => fn(updateData));
      },
      true
    );
  }

  unload() {
    unmountApp(this._info.name);
  }

  reload() {
    reload(this._info.name);
  }

  postData(data: Recordable) {
    microApp.setData(this._info.name, data);
  }

  addEventListener(lifecycle: MicroAppLifecyle, handler: Fn<CustomEvent>) {
    if (!this.getEventHandler(lifecycle)) this._eventHandlers.set(lifecycle, [handler]);
    else this.getEventHandler(lifecycle)?.push(handler);
  }

  removeEventListener(lifecycle: MicroAppLifecyle, handler: Fn<CustomEvent>) {
    const handlers = this.getEventHandler(lifecycle);
    handlers?.splice(
      handlers.findIndex((el) => el === handler),
      1
    );
  }

  addDataListener(handler: Fn<Recordable>) {
    this._dataHandlers.push(handler);
  }

  removeDataListener(handler: Fn<Recordable>) {
    this._dataHandlers.splice(
      this._dataHandlers.findIndex((el: Fn<Recordable>) => el === handler),
      1
    );
  }

  clearDataListener() {
    microApp.clearDataListener(this._info.name);
    this._dataHandlers = [];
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