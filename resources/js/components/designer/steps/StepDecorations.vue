<script setup lang="ts">
import { computed } from 'vue';
import ColorPalette from '../ColorPalette.vue';
import DecoItem from '../DecoItem.vue';

const props = defineProps<{
    mode:
        | 'place_deco'
        | 'transform_translate'
        | 'transform_rotate'
        | 'draw_piping';
    selectedDeco: string;
    decoColor: string;
    decoScale: number;
    pipingThickness: number;
    customText: string;
    candleNumber: number;
}>();

const emit = defineEmits<{
    (
        e: 'update:mode',
        value:
            | 'place_deco'
            | 'transform_translate'
            | 'transform_rotate'
            | 'draw_piping',
    ): void;
    (e: 'update:selectedDeco', value: string): void;
    (e: 'update:decoColor', value: string): void;
    (e: 'update:decoScale', value: number): void;
    (e: 'update:pipingThickness', value: number): void;
    (e: 'update:customText', value: string): void;
    (e: 'update:candleNumber', value: number): void;
    (e: 'undo'): void;
    (e: 'clear'): void;
}>();

const decorationItems = [
    { value: 'none', label: 'Tidak Ada', icon: '🚫', category: 'General' },
    { value: 'rose', label: 'Mawar', icon: '🌹', category: 'Decorations' },
    { value: 'leaf', label: 'Daun', icon: '🍃', category: 'Decorations' },
    { value: 'heart', label: 'Hati', icon: '❤️', category: 'Decorations' },
    {
        value: 'mini_bow',
        label: 'Pita Mini',
        icon: '🎀',
        category: 'Decorations',
    },
    {
        value: 'choco_shard',
        label: 'Cokelat',
        icon: '🍫',
        category: 'Decorations',
    },
    { value: 'candle_1', label: 'Lilin (1)', icon: '🕯️', category: 'Toppers' },
    { value: 'candle_3', label: 'Lilin (3)', icon: '🕯️', category: 'Toppers' },
    {
        value: 'candle_spiral',
        label: 'Lilin Spiral',
        icon: '🕯️',
        category: 'Toppers',
    },
    {
        value: 'candle_number',
        label: 'Lilin Angka',
        icon: '🔢',
        category: 'Toppers',
    },
    {
        value: 'gold_ball',
        label: 'Bola Gold',
        icon: '🟡',
        category: 'Decorations',
    },
    { value: 'love_text', label: '"LOVE"', icon: '💕', category: 'Toppers' },
    { value: 'custom_text', label: 'Teks 3D', icon: '✏️', category: 'Custom' },
];

const helpText = computed(() => {
    switch (props.mode) {
        case 'place_deco':
            return 'Pilih item, lalu klik di mana saja pada kue untuk menempatkannya!';
        case 'transform_translate':
            return 'Klik pada dekorasi untuk menggesernya.';
        case 'transform_rotate':
            return 'Klik pada dekorasi untuk memutarnya.';
        case 'draw_piping':
            return 'Klik dan seret pada kue untuk menggambar frosting!';
        default:
            return '';
    }
});
</script>

<template>
    <div class="space-y-6">
        <div>
            <h2 class="font-display text-2xl font-bold text-on-surface">
                Dekorasi
            </h2>
            <p class="text-sm text-on-surface-variant">
                Tambahkan topping, lilin, dan pesan kustom.
            </p>
        </div>

        <!-- Interaction Mode Tabs -->
        <div class="flex rounded-xl bg-surface-variant p-1">
            <button
                @click="emit('update:mode', 'place_deco')"
                class="flex-1 rounded-lg py-2 text-xs font-semibold transition-all duration-200"
                :class="
                    mode === 'place_deco'
                        ? 'bg-white text-[#ac2471] shadow'
                        : 'text-on-surface-variant hover:text-on-surface'
                "
            >
                🎂 Letakkan
            </button>
            <button
                @click="emit('update:mode', 'transform_translate')"
                class="flex-1 rounded-lg py-2 text-xs font-semibold transition-all duration-200"
                :class="
                    mode === 'transform_translate'
                        ? 'bg-white text-[#ac2471] shadow'
                        : 'text-on-surface-variant hover:text-on-surface'
                "
            >
                ↔️ Geser
            </button>
            <button
                @click="emit('update:mode', 'transform_rotate')"
                class="flex-1 rounded-lg py-2 text-xs font-semibold transition-all duration-200"
                :class="
                    mode === 'transform_rotate'
                        ? 'bg-white text-[#ac2471] shadow'
                        : 'text-on-surface-variant hover:text-on-surface'
                "
            >
                🔄 Putar
            </button>
            <button
                @click="emit('update:mode', 'draw_piping')"
                class="flex-1 rounded-lg py-2 text-xs font-semibold transition-all duration-200"
                :class="
                    mode === 'draw_piping'
                        ? 'bg-white text-[#ac2471] shadow'
                        : 'text-on-surface-variant hover:text-on-surface'
                "
            >
                ✍️ Gambar
            </button>
        </div>

        <div
            class="rounded-lg border-l-4 border-secondary-container/50 bg-secondary/10 p-3 text-sm font-medium text-[#ac2471]"
        >
            {{ helpText }}
        </div>

        <!-- Place Deco Panel -->
        <div v-if="mode === 'place_deco'" class="space-y-4">
            <div
                class="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-3 xl:grid-cols-4"
            >
                <DecoItem
                    v-for="item in decorationItems"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                    :icon="item.icon"
                    :isSelected="selectedDeco === item.value"
                    @select="(val) => emit('update:selectedDeco', val)"
                />
            </div>

            <div v-if="selectedDeco === 'candle_number'" class="space-y-2">
                <label
                    for="candle-number"
                    class="font-body text-sm font-semibold text-on-surface"
                    >Angka Lilin</label
                >
                <select
                    id="candle-number"
                    :value="candleNumber"
                    @change="
                        (e) =>
                            emit(
                                'update:candleNumber',
                                Number((e.target as HTMLSelectElement).value),
                            )
                    "
                    class="w-full rounded-lg border border-outline-variant bg-white px-3 py-2 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                >
                    <option
                        v-for="digit in 10"
                        :key="digit - 1"
                        :value="digit - 1"
                    >
                        {{ digit - 1 }}
                    </option>
                </select>
            </div>

            <div
                v-if="selectedDeco === 'custom_text'"
                class="animate-in fade-in slide-in-from-top-2 mt-2"
            >
                <label
                    class="font-body text-xs font-semibold tracking-wider text-on-surface uppercase"
                    >Masukkan Teks Kustom</label
                >
                <input
                    type="text"
                    :value="customText"
                    @input="
                        (e) =>
                            emit(
                                'update:customText',
                                (e.target as HTMLInputElement).value,
                            )
                    "
                    placeholder="Masukkan teks (cth: Selamat Ultah)"
                    class="mt-1 w-full rounded-lg border border-outline-variant bg-white px-3 py-2 text-sm transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
            </div>
        </div>

        <!-- Piping Size Panel -->
        <div v-if="mode === 'draw_piping'" class="space-y-2">
            <div class="flex items-center justify-between">
                <label
                    class="font-body text-xs font-semibold tracking-wider text-on-surface uppercase"
                    >Ketebalan Piping</label
                >
                <span class="text-xs font-bold text-[#ac2471]"
                    >{{ Math.round(pipingThickness * 1000) }}mm</span
                >
            </div>
            <input
                type="range"
                min="0.005"
                max="0.04"
                step="0.005"
                :value="pipingThickness"
                @input="
                    (e) =>
                        emit(
                            'update:pipingThickness',
                            parseFloat((e.target as HTMLInputElement).value),
                        )
                "
                class="w-full accent-primary"
            />
        </div>

        <hr class="border-outline-variant/30" />

        <!-- Shared Size and Color Options -->
        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div
                v-if="
                    mode === 'draw_piping' ||
                    !['none', 'leaf', 'choco_shard', 'gold_ball'].includes(
                        selectedDeco,
                    )
                "
                class="space-y-3"
            >
                <h3
                    class="font-body text-sm font-semibold tracking-wider text-on-surface uppercase"
                >
                    Warna Item
                </h3>
                <ColorPalette
                    :modelValue="decoColor"
                    @update:modelValue="(val) => emit('update:decoColor', val)"
                />
            </div>
            <div class="space-y-2">
                <div class="flex items-center justify-between">
                    <h3
                        class="font-body text-sm font-semibold tracking-wider text-on-surface uppercase"
                    >
                        Ukuran Item
                    </h3>
                    <span class="text-xs font-bold text-[#ac2471]"
                        >{{ decoScale.toFixed(1) }}x</span
                    >
                </div>
                <input
                    type="range"
                    min="0.5"
                    max="2.0"
                    step="0.1"
                    :value="decoScale"
                    @input="
                        (e) =>
                            emit(
                                'update:decoScale',
                                parseFloat(
                                    (e.target as HTMLInputElement).value,
                                ),
                            )
                    "
                    class="w-full accent-primary"
                />
            </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex gap-3 pt-4">
            <button
                @click="emit('undo')"
                class="glass flex-1 rounded-lg border border-outline-variant/50 py-2 text-sm font-semibold text-[#d4af37] transition-all hover:bg-surface hover:shadow-sm"
            >
                ↩ Batalkan
            </button>
            <button
                @click="emit('clear')"
                class="flex-1 rounded-lg bg-error/10 py-2 text-sm font-semibold text-error transition-all hover:bg-error/20"
            >
                🗑️ Hapus Semua
            </button>
        </div>
    </div>
</template>
