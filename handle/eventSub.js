// 发布订阅模式的核心是： 事件中心 eventEmitter
/**
 * 订阅事件 on
 * 取消订阅 off
 * 发布事件 emit
 * 一次性订阅 once
 */

class EventEmitter {
  constructor() {
    this.event = {};
  }
  on(event, cb) {

  }
  emit(event, ...args) {

  }

  off(event, cb)
}
