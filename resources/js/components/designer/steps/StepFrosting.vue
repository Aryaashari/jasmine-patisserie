<script setup lang="ts">
import ColorPalette from '../ColorPalette.vue';

defineProps<{
    color: string;
}>();

const emit = defineEmits<{
    (e: 'update:color', value: string): void;
}>();
</script>

<template>
    <div class="space-y-6">
        <div>
            <h2 class="font-display text-2xl font-bold text-on-surface">
                Warna Frosting
            </h2>
            <p class="text-sm text-on-surface-variant">
                Pilih warna lapisan luar kue Anda.
            </p>
        </div>

        <!-- Frosting Color -->
        <div class="space-y-3">
            <h3
                class="font-body text-sm font-semibold tracking-wider text-on-surface uppercase"
            >
                Warna Dasar
            </h3>
            <ColorPalette
                :modelValue="color"
                @update:modelValue="(val) => emit('update:color', val)"
            />
        </div>
    </div>
</template>
