/**
 * Prop Types 工具
 */
import { PropType } from 'vue'

export const propTypes = {
  string: String,
  number: Number,
  boolean: Boolean,
  array: Array as PropType<any[]>,
  object: Object as PropType<Record<string, any>>,
  function: Function as PropType<(...args: any[]) => any>,
}

export default propTypes