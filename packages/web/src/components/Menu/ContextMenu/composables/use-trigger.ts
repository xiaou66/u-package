import { computed, ref, type Ref } from 'vue';

interface UseTriggerProps {
  defaultPopupVisible: Ref<boolean>;
  popupVisible: Ref<boolean | undefined>;
  emit: (event: string, ...args: any[]) => void;
}

export function useTrigger({ defaultPopupVisible, popupVisible, emit }: UseTriggerProps) {
  const _popupVisible = ref(defaultPopupVisible.value);

  const computedPopupVisible = computed(() => {
    return popupVisible.value !== undefined ? popupVisible.value : _popupVisible.value;
  });

  const handlePopupVisibleChange = (visible: boolean) => {
    if (popupVisible.value === undefined) {
      _popupVisible.value = visible;
    }
    emit('update:popupVisible', visible);
    emit('popupVisibleChange', visible);
  };

  return {
    computedPopupVisible,
    handlePopupVisibleChange,
  };
} 