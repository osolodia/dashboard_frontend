<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { User } from '@/types/User'
import type { DashboardBlock } from '@/types/DashboardBlock'

const props = defineProps<{
  users: User[]
  blocks: DashboardBlock[]
  persist?: (payload: { userId: number; blockIds: number[] }) => Promise<void>
}>()

const emit = defineEmits<{
  save: [payload: { userId: number; blockIds: number[] }]
}>()

const selectedUserId = ref<number | null>(null)
const displayOrder = ref<number[]>([])
const selectedIds = ref<number[]>([])
const draggedId = ref<number | null>(null)
const loading = ref(false)
const savedPayload = ref<number[] | null>(null)

const blockById = computed(() => {
  const m = new Map<number, DashboardBlock>()
  for (const b of props.blocks) {
    m.set(b.id, b)
  }
  return m
})

function getUserOrderedBlockIds(user: User): number[] {
  const raw = user.blocks
  if (!raw?.length) return []
  const ordered: number[] = []
  for (const item of raw as unknown[]) {
    if (typeof item === 'number') {
      ordered.push(item)
    } else if (typeof item === 'string') {
      const block = props.blocks.find((b) => b.name === item || b.code === item)
      if (block) ordered.push(block.id)
    } else if (item && typeof item === 'object' && 'id' in item) {
      ordered.push(Number((item as { id: number }).id))
    }
  }
  return ordered
}

function allBlockIds(): number[] {
  return props.blocks.map((b) => b.id)
}

function blockName(id: number): string {
  return props.blocks.find((b) => b.id === id)?.name ?? ''
}

function sortIdsAlphabetically(ids: number[]): number[] {
  return [...ids].sort((a, b) => blockName(a).localeCompare(blockName(b), 'ru'))
}

function roleLabel(user: User): string {
  const r = user.role as { name?: string } | string | undefined
  if (r == null) return '—'
  if (typeof r === 'string') return r
  return r.name ?? '—'
}

function applyUser(user: User | undefined) {
  if (!user) {
    displayOrder.value = sortIdsAlphabetically(allBlockIds())
    selectedIds.value = []
    savedPayload.value = null
    return
  }
  const valid = new Set(allBlockIds())
  const orderedRaw = getUserOrderedBlockIds(user)
  const ordered: number[] = []
  const seen = new Set<number>()
  for (const id of orderedRaw) {
    if (!valid.has(id) || seen.has(id)) continue
    seen.add(id)
    ordered.push(id)
  }
  const rest = sortIdsAlphabetically(allBlockIds().filter((id) => !seen.has(id)))
  displayOrder.value = [...ordered, ...rest]
  selectedIds.value = [...ordered]
  savedPayload.value = currentSavePayload()
}

const selectedUser = computed(() =>
  selectedUserId.value == null ? undefined : props.users.find((u) => u.id === selectedUserId.value)
)

watch(
  () => [selectedUserId.value, props.users, props.blocks] as const,
  () => { applyUser(selectedUser.value) },
  { immediate: true }
)

function currentSavePayload(): number[] {
  return displayOrder.value.filter((id) => selectedIds.value.includes(id))
}

const hasChanges = computed(() => {
  if (selectedUserId.value == null || savedPayload.value == null) return false
  const cur = currentSavePayload()
  const sav = savedPayload.value
  if (cur.length !== sav.length) return true
  return cur.some((id, i) => id !== sav[i])
})

function toggleBlock(id: number, checked: boolean) {
  const set = new Set(selectedIds.value)
  if (checked) set.add(id)
  else set.delete(id)
  selectedIds.value = [...set]
}

function onDragStart(id: number) { draggedId.value = id }
function onDragEnd() { draggedId.value = null }
function onDrop(targetId: number) {
  const dragId = draggedId.value
  if (dragId === null || dragId === targetId) return
  const order = [...displayOrder.value]
  const from = order.indexOf(dragId)
  const to = order.indexOf(targetId)
  if (from === -1 || to === -1) return
  order.splice(from, 1)
  order.splice(to, 0, dragId)
  displayOrder.value = order
}

function onUserSelectChange(e: Event) {
  const v = (e.target as HTMLSelectElement).value
  selectedUserId.value = v === '' ? null : Number(v)
}

async function saveChanges() {
  if (selectedUserId.value == null || !hasChanges.value) return
  loading.value = true
  try {
    const blockIds = currentSavePayload()
    const payload = { userId: selectedUserId.value, blockIds }
    if (props.persist) await props.persist(payload)
    else emit('save', payload)
    savedPayload.value = [...blockIds]
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="admin-home">
    <div class="user-selector">
      <label for="user-select">Пользователь</label>
      <select id="user-select" class="user-select" :value="selectedUserId === null ? '' : String(selectedUserId)" @change="onUserSelectChange">
        <option value="" disabled>Выберите пользователя</option>
        <option v-for="user in users" :key="user.id" :value="String(user.id)">
          {{ user.fio_1c }} ({{ user.login_ad }}) — {{ roleLabel(user) }}
        </option>
      </select>
    </div>

    <div v-if="selectedUserId != null" class="blocks-section">
      <h3>Доступные блоки</h3>
      <p class="hint">
        Отмечены блоки пользователя (сверху — в исходном порядке). Остальные — по алфавиту внизу. Перетаскивайте строки за
        ручку, чтобы задать порядок на дашборде.
      </p>
      <div class="blocks-list" role="list">
        <div
          v-for="blockId in displayOrder"
          :key="blockId"
          class="block-item"
          :class="{ dragging: draggedId === blockId }"
          role="listitem"
          draggable="true"
          @dragstart="onDragStart(blockId)"
          @dragend="onDragEnd"
          @dragover.prevent
          @drop.prevent="onDrop(blockId)">
          <span class="drag-handle" title="Перетащить" aria-hidden="true">⋮⋮</span>
          <label class="block-label">
            <input type="checkbox" :checked="selectedIds.includes(blockId)" @change="toggleBlock(blockId, ($event.target as HTMLInputElement).checked)" />
            <span>{{ blockById.get(blockId)?.name ?? blockId }}</span>
          </label>
        </div>
      </div>

      <button type="button" class="save-button" :class="{ 'has-changes': hasChanges }" :disabled="!hasChanges || loading" @click="saveChanges">
        {{ loading ? 'Сохранение...' : 'Сохранить изменения' }}
      </button>
    </div>
  </div>
</template>

<style>
@import '@/styles/WidgetsSettings.css';
</style>