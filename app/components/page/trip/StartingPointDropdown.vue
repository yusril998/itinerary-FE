<template>
  <div
    ref="root"
    class="w-full relative"
    :class="{ 'opacity-60 pointer-events-none': disabled }"
  >
    <label
      v-if="label"
      class="text-xs md:text-s-bold text-on-surface font-semibold"
    >
      {{ label }}
    </label>

    <button
      ref="triggerRef"
      type="button"
      class="flex h-12 w-full mt-[3px] items-center gap-2 rounded-lg border border-outline bg-white px-4 py-2 text-left transition hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
      :aria-expanded="open ? 'true' : 'false'"
      :aria-controls="dropdownId"
      @click="toggle"
      @keydown="onTriggerKeydown"
    >
      <div class="flex flex-1 flex-wrap items-center gap-1">
        <template v-if="multiple">
          <template v-if="selectedItems.length">
            <span
              v-for="(opt, i) in visibleTags"
              :key="i"
              class="inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-sm"
            >
              {{ opt.label }}
              <button
                class="rounded p-0.5 hover:bg-black/5"
                @click.stop="removeValue(opt.value)"
                aria-label="remove"
              >
                ✕
              </button>
            </span>
            <span
              v-if="hiddenTagCount > 0"
              class="text-sm text-on-surface-variant"
            >
              +{{ hiddenTagCount }}
            </span>
          </template>
          <span v-else class="text-neutral-400 text-sm">{{ placeholder }}</span>
        </template>

        <template v-else>
          <span class="text-s" v-if="selectedItems.length">{{
            selectedItems[0].label
          }}</span>
          <span v-else class="text-neutral-400 text-sm">{{ placeholder }}</span>
        </template>
      </div>

      <div class="flex items-center gap-1">
        <button
          v-if="clearable && selectedValuesLength > 0"
          class="rounded p-1 hover:bg-black/5"
          @click.stop="clearSelection"
          aria-label="clear"
        >
          ✕
        </button>
        <svg
          class="h-4 w-4 transition"
          :class="{ 'rotate-180': open }"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.18l3.71-3.95a.75.75 0 111.08 1.04l-4.25 4.52a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
            clip-rule="evenodd"
          />
        </svg>
      </div>
    </button>

    <Teleport to="body">
      <div
        v-if="open"
        :id="dropdownId"
        class="absolute z-[9999]"
        :style="{
          top: `${triggerRect.bottom + windowScrollY + 4}px`,
          left: `${triggerRect.left + windowScrollX}px`,
          width: `${triggerRect.width}px`,
        }"
      >
        <div
          class="rounded-lg border border-surface-tint bg-white"
          style="box-shadow: 0px 4px 8px 0px #0000001a"
          role="listbox"
          :aria-multiselectable="multiple ? 'true' : 'false'"
          @keydown="onListKeydown"
          tabindex="-1"
          ref="listEl"
        >
          <div v-if="searchable" class="flex items-center gap-2 px-3 pt-3">
            <svg
              class="h-4 w-4 opacity-60"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="7" stroke-width="2" />
              <path d="M20 20L17 17" stroke-width="2" />
            </svg>
            <input
              ref="searchEl"
              v-model="query"
              type="text"
              :placeholder="searchPlaceholder"
              class="w-full rounded-md border border-transparent px-1.5 py-1 outline-none focus:border-transparent text-sm placeholder:text-[14px]"
              @keydown.stop="onSearchKeydown"
            />
          </div>

          <ul
            class="max-h-64 overflow-auto py-1"
            :class="!searchable ? 'pt-2' : ''"
          >
            <li
              v-for="(opt, idx) in filteredOptions"
              :key="opt.value"
              class="cursor-pointer px-3 py-2"
              :class="[
                idx === activeIndex ? 'bg-primary/5' : '',
                opt.disabled ? 'opacity-40 pointer-events-none' : '',
              ]"
              role="option"
              :aria-selected="isSelected(opt.value) ? 'true' : 'false'"
              @mouseenter="activeIndex = idx"
              @click="selectOption(opt)"
            >
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-[15px] leading-5">{{ opt.label }}</div>
                  <div
                    v-if="opt.caption"
                    class="text-xs text-neutral-500 leading-4"
                  >
                    {{ opt.caption }}
                  </div>
                </div>
                <span v-if="isSelected(opt.value)">✔</span>
              </div>
            </li>

            <li
              v-if="props.loading"
              class="px-3 py-3 text-sm text-neutral-500 flex items-center gap-2"
            >
              <svg
                class="animate-spin h-4 w-4 text-neutral-500"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                />
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>
              Loading...
            </li>

            <li
              v-if="
                !loading &&
                query.trim() !== '' &&
                filteredOptions.length === 0 &&
                searchFinished
              "
              class="px-3 py-3 text-sm text-neutral-500"
            >
              {{ emptyText }}
            </li>
          </ul>
        </div>
      </div>
    </Teleport>

    <p
      v-if="typeof error === 'string' && error"
      class="mt-1 text-xs text-danger flex gap-2 items-center"
    >
      <UiIcon
        :icon="AlertDiamondIcon"
        size="12"
        class="text-danger -mt-[2px]"
      />
      {{ error }}
    </p>
  </div>
</template>

<script setup>
import {
  computed,
  ref,
  watch,
  onMounted,
  onBeforeUnmount,
  nextTick,
} from "vue";
import { AlertDiamondIcon } from "@hugeicons/core-free-icons";

const props = defineProps({
  label: { type: String, default: "" },
  options: { type: Array, default: () => [] },
  modelValue: { default: null },
  multiple: { type: Boolean, default: false },
  placeholder: { type: String, default: "Pilih" },
  searchable: { type: Boolean, default: true },
  searchPlaceholder: { type: String, default: "Search" },
  error: {
    default: false,
    validator: (v) => typeof v === "boolean" || typeof v === "string",
  },
  clearable: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
  maxTagCount: { type: Number, default: 3 },
  emptyText: { type: String, default: "No result found" },
  filter: { type: Function, default: null },
  by: { type: String, default: "value" },
  loading: { type: Boolean, default: false },
});

const emit = defineEmits([
  "update:modelValue",
  "change",
  "open",
  "close",
  "search",
]);

const open = ref(false);
const root = ref(null);
const triggerRef = ref(null);
const searchEl = ref(null);
const listEl = ref(null);
const query = ref("");
const activeIndex = ref(0);
const dropdownId = `dd-${Math.random().toString(36).slice(2)}`;
const searchFinished = ref(false);
const triggerRect = ref({ top: 0, left: 0, width: 0, bottom: 0 });
const windowScrollY = ref(0);
const windowScrollX = ref(0);

function updateTriggerRect() {
  if (triggerRef.value) {
    const rect = triggerRef.value.getBoundingClientRect();
    triggerRect.value = rect;
    windowScrollY.value = window.scrollY;
    windowScrollX.value = window.scrollX;
  }
}

function isSelected(v) {
  if (props.multiple) {
    const arr = Array.isArray(props.modelValue) ? props.modelValue : [];
    return arr.some((x) => equalBy(x, v));
  }
  return equalBy(props.modelValue, v);
}

const equalBy = (a, b) => {
  if (props.by && typeof a === "object" && typeof b === "object") {
    return a?.[props.by] === b?.[props.by];
  }
  return a === b;
};

const selectedItems = computed(() => {
  if (props.multiple) {
    const arr = Array.isArray(props.modelValue) ? props.modelValue : [];
    return props.options.filter((o) => arr.some((v) => equalBy(v, o.value)));
  }
  return props.options.filter((o) => equalBy(props.modelValue, o.value));
});

const selectedValuesLength = computed(() =>
  props.multiple
    ? Array.isArray(props.modelValue)
      ? props.modelValue.length
      : 0
    : selectedItems.value.length
);

const visibleTags = computed(() =>
  selectedItems.value.slice(0, props.maxTagCount)
);
const hiddenTagCount = computed(() =>
  Math.max(0, selectedItems.value.length - props.maxTagCount)
);

const filteredOptions = computed(() => {
  const raw = query.value || "";
  const q = raw.trim().toLowerCase();

  const list = props.options || [];

  if (!q) return list;

  if (typeof props.filter === "function") {
    try {
      return list.filter((o) => props.filter(o, q));
    } catch (e) {
      console.error("Custom filter error:", e);
      return list;
    }
  }

  const tokens = q.split(/\s+/).filter(Boolean);
  return list.filter((o) => {
    const label = String(o.label ?? "").toLowerCase();
    const caption = String(o.caption ?? "").toLowerCase();

    return tokens.some((t) => label.includes(t) || caption.includes(t));
  });
});

function selectOption(opt) {
  if (props.multiple) {
    const arr = Array.isArray(props.modelValue) ? [...props.modelValue] : [];
    const idx = arr.findIndex((x) => equalBy(x, opt.value));
    if (idx >= 0) arr.splice(idx, 1);
    else arr.push(opt.value);
    emit("update:modelValue", arr);
    emit("change", arr);
  } else {
    emit("update:modelValue", opt.value);
    emit("change", opt.value);
    closePanel();
  }
}

function removeValue(val) {
  if (!props.multiple) return;
  const arr = Array.isArray(props.modelValue) ? [...props.modelValue] : [];
  const idx = arr.findIndex((x) => equalBy(x, val));
  if (idx >= 0) {
    arr.splice(idx, 1);
    emit("update:modelValue", arr);
    emit("change", arr);
  }
}

function clearSelection() {
  emit("update:modelValue", props.multiple ? [] : null);
  emit("change", props.multiple ? [] : null);
  query.value = "";
}

function openPanel() {
  if (props.disabled) return;
  if (!open.value) {
    updateTriggerRect();
    open.value = true;
    emit("open");
    nextTick(() => {
      if (props.searchable) {
        searchEl.value?.focus();
      } else {
        listEl.value?.focus();
      }
    });
  }
}

function closePanel() {
  if (open.value) {
    open.value = false;
    activeIndex.value = 0;
    query.value = "";
    emit("close");
  }
}

function toggle() {
  open.value ? closePanel() : openPanel();
}

function handleClickOutside(e) {
  if (!root.value) return;
  if (!root.value.contains(e.target) && !listEl.value?.contains(e.target)) {
    closePanel();
  }
}

function onTriggerKeydown(e) {
  if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
    e.preventDefault();
    openPanel();
  }
}

function onSearchKeydown(e) {
  if (e.key === "ArrowDown") {
    e.preventDefault();
    activeIndex.value = Math.min(
      activeIndex.value + 1,
      filteredOptions.value.length - 1
    );
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    activeIndex.value = Math.max(activeIndex.value - 1, 0);
  } else if (e.key === "Enter") {
    e.preventDefault();
    const opt = filteredOptions.value[activeIndex.value];
    if (opt && !opt.disabled) selectOption(opt);
  } else if (e.key === "Escape") {
    e.preventDefault();
    closePanel();
  }
}

watch(query, async (val) => {
  if (props.searchable) {
    searchFinished.value = false;
    emit("search", val);
    if (!open.value && val.trim().length > 0) {
      openPanel();
    }
  }
});

watch(
  () => props.loading,
  (isLoading) => {
    if (!isLoading) {
      searchFinished.value = true;
    }
  }
);

watch(
  () => props.options,
  async (newVal) => {
    if (open.value && newVal.length > 0) {
      await nextTick();
      updateTriggerRect();
    }
  },
  { deep: true }
);

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
  window.addEventListener("scroll", updateTriggerRect, true);
  window.addEventListener("resize", updateTriggerRect);
});
onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
  window.removeEventListener("scroll", updateTriggerRect, true);
  window.removeEventListener("resize", updateTriggerRect);
});
</script>

<style scoped></style>
