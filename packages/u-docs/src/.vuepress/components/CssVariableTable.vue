<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'

import type {
  CssVariableTableLocaleText,
  CssVariableTableRow,
} from './uStylesCssVariableTableData'

type CopyableColumn = 'value' | 'cssVar'
type CopiedCellKey = `${number}:${CopyableColumn}` | null

type TableHeaders = {
  name: string
  value: string
  cssVar: string
  description: string
}

type TableRow = CssVariableTableRow & {
  description: string | CssVariableTableLocaleText
}

const props = withDefaults(
  defineProps<{
    rows: TableRow[]
    headers: TableHeaders
    copiedLabel: string
    tableLabel?: string
    locale?: 'en' | 'zh'
  }>(),
  {
    locale: 'en',
    tableLabel: '',
  },
)

const copiedCellKey = ref<CopiedCellKey>(null)
const copyFeedbackTimer = ref<number | null>(null)
const liveAnnouncement = ref('')

const normalizedRows = computed(() =>
  props.rows.map((row) => ({
    ...row,
    description:
      typeof row.description === 'string'
        ? row.description
        : row.description[props.locale] ?? row.description.en,
    swatch: row.swatch ?? row.value,
  })),
)

const clearCopyFeedback = () => {
  copiedCellKey.value = null
  liveAnnouncement.value = ''

  if (copyFeedbackTimer.value !== null) {
    window.clearTimeout(copyFeedbackTimer.value)
    copyFeedbackTimer.value = null
  }
}

const scheduleCopyFeedbackReset = () => {
  if (copyFeedbackTimer.value !== null) {
    window.clearTimeout(copyFeedbackTimer.value)
  }

  copyFeedbackTimer.value = window.setTimeout(() => {
    copiedCellKey.value = null
    liveAnnouncement.value = ''
    copyFeedbackTimer.value = null
  }, 1000)
}

const copyWithExecCommand = (text: string) => {
  const textarea = document.createElement('textarea')

  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.setAttribute('aria-hidden', 'true')
  textarea.style.position = 'fixed'
  textarea.style.top = '-9999px'
  textarea.style.left = '-9999px'

  document.body.appendChild(textarea)
  textarea.select()
  textarea.setSelectionRange(0, textarea.value.length)

  const copied = document.execCommand('copy')

  document.body.removeChild(textarea)

  return copied
}

const markCopySuccess = (key: Exclude<CopiedCellKey, null>, text: string) => {
  copiedCellKey.value = key
  liveAnnouncement.value = `${props.copiedLabel}: ${text}`
  scheduleCopyFeedbackReset()
}

const copyCellText = async (text: string, key: Exclude<CopiedCellKey, null>) => {
  if (!text) {
    return
  }

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      markCopySuccess(key, text)
      return
    }

    if (copyWithExecCommand(text)) {
      markCopySuccess(key, text)
      return
    }

    console.warn('[CssVariableTable] Clipboard API is not available in this environment.')
  } catch (error) {
    try {
      if (copyWithExecCommand(text)) {
        markCopySuccess(key, text)
        return
      }
    } catch (fallbackError) {
      console.warn('[CssVariableTable] Fallback copy failed.', fallbackError)
    }

    console.warn('[CssVariableTable] Failed to copy cell text.', error)
  }
}

const getCellKey = (rowIndex: number, column: CopyableColumn) => `${rowIndex}:${column}` as const
const isCopiedCell = (key: Exclude<CopiedCellKey, null>) => copiedCellKey.value === key
const getCopyButtonText = (originalText: string, key: Exclude<CopiedCellKey, null>) =>
  (isCopiedCell(key) ? props.copiedLabel : originalText)

onBeforeUnmount(() => {
  clearCopyFeedback()
})
</script>

<template>
  <div class="u-css-variable-table" role="region" :aria-label="props.tableLabel || headers.name">
    <div class="u-css-variable-table__sr-only" aria-live="polite" aria-atomic="true">
      {{ liveAnnouncement }}
    </div>
    <div class="u-css-variable-table__scroll">
      <table>
        <thead class="u-css-variable-table__header">
          <tr>
            <th scope="col">{{ headers.name }}</th>
            <th scope="col">{{ headers.value }}</th>
            <th scope="col">{{ headers.cssVar }}</th>
            <th scope="col">{{ headers.description }}</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(row, rowIndex) in normalizedRows"
            :key="row.cssVar"
            class="u-css-variable-table__row"
          >
            <th scope="row" class="u-css-variable-table__name-cell">
              <div class="u-css-variable-table__name-content">
                <span
                  class="u-css-variable-table__swatch"
                  :style="{ backgroundColor: row.swatch }"
                  aria-hidden="true"
                />
                <span class="u-css-variable-table__token-name">{{ row.tokenName }}</span>
              </div>
            </th>
            <td>
              <button
                type="button"
                class="u-css-variable-table__copy-button"
                :title="row.value"
                :class="{ 'is-copied': isCopiedCell(getCellKey(rowIndex, 'value')) }"
                :aria-label="`${headers.value}: ${row.value}`"
                @click="copyCellText(row.value, getCellKey(rowIndex, 'value'))"
              >
                <span>{{ getCopyButtonText(row.value, getCellKey(rowIndex, 'value')) }}</span>
              </button>
            </td>
            <td>
              <button
                type="button"
                class="u-css-variable-table__copy-button u-css-variable-table__copy-button--monospace"
                :title="row.cssVar"
                :class="{ 'is-copied': isCopiedCell(getCellKey(rowIndex, 'cssVar')) }"
                :aria-label="`${headers.cssVar}: ${row.cssVar}`"
                @click="copyCellText(row.cssVar, getCellKey(rowIndex, 'cssVar'))"
              >
                <span>{{ getCopyButtonText(row.cssVar, getCellKey(rowIndex, 'cssVar')) }}</span>
              </button>
            </td>
            <td class="u-css-variable-table__description-cell">
              {{ row.description }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
