<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { ref, computed, watch } from 'vue';
import GalleryCakeCard from '@/components/GalleryCakeCard.vue';
import MainLayout from '@/layouts/MainLayout.vue';

const props = defineProps<{
    categories: Array<{ value: string; label: string }>;
    cakes: any[];
    selectedCategory?: string;
}>();

// Filter States
const selectedCategory = ref(
    props.categories.some(
        (category) => category.value === props.selectedCategory,
    )
        ? props.selectedCategory
        : 'All',
);
const minPrice = ref(0);
const maxPrice = ref(5000000);
const maxRangeLimit = 5000000;

// Watchers to ensure minPrice doesn't exceed maxPrice
watch(minPrice, (val) => {
    if (val > maxPrice.value) {
        minPrice.value = maxPrice.value;
    }
});

watch(maxPrice, (val) => {
    if (val < minPrice.value) {
        maxPrice.value = minPrice.value;
    }
});

// Filter logic
const filteredCakes = computed(() => {
    return props.cakes.filter((cake) => {
        const categoryMatch =
            selectedCategory.value === 'All' ||
            cake.category === selectedCategory.value;
        const priceMatch =
            cake.price >= minPrice.value && cake.price <= maxPrice.value;

        return categoryMatch && priceMatch;
    });
});

// Format pricing helper
function formatRupiah(value: number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(value);
}

// Reset filters
const hasActiveFilters = computed(() => {
    return (
        selectedCategory.value !== 'All' ||
        minPrice.value > 0 ||
        maxPrice.value < maxRangeLimit
    );
});

function resetFilters() {
    selectedCategory.value = 'All';
    minPrice.value = 0;
    maxPrice.value = maxRangeLimit;
}

// Collapsible filters for mobile
const showMobileFilters = ref(false);
</script>

<template>
    <Head title="Gallery Kue — Koleksi Pâtisserie Premium" />

    <MainLayout>
        <!-- Page Header -->
        <header
            class="relative overflow-hidden bg-[#fff8f7] pt-32 pb-20 md:pt-40 md:pb-28"
        >
            <!-- Decorative background elements -->
            <div
                class="absolute inset-0 z-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiMyMDEhMWEiLz48L3N2Zz4=')] opacity-[0.03]"
            ></div>
            <div
                class="animate-pulse-slow absolute -top-[20%] -left-[10%] z-0 h-[70%] w-[60%] rounded-full bg-gradient-to-r from-[#ac2471]/10 to-[#fd68b3]/10 blur-[100px]"
            ></div>
            <div
                class="animate-pulse-slow absolute -right-[10%] -bottom-[20%] z-0 h-[60%] w-[50%] rounded-full bg-gradient-to-l from-[#d4af37]/10 to-[#ffe088]/10 blur-[80px]"
                style="animation-delay: 2s"
            ></div>

            <div
                class="relative z-10 mx-auto max-w-5xl px-4 text-center md:px-16"
            >
                <!-- Badge -->
                <div
                    class="glass animate-fade-in-up mb-6 inline-flex items-center gap-2 rounded-full border border-[#ac2471]/20 px-4 py-2 opacity-0 shadow-sm"
                    style="animation-fill-mode: forwards"
                >
                    <span
                        class="h-2 w-2 animate-pulse rounded-full bg-[#ac2471]"
                    ></span>
                    <span
                        class="text-xs font-bold tracking-wider text-[#ac2471] uppercase"
                        >Koleksi Spesial</span
                    >
                </div>

                <!-- Title -->
                <h1
                    class="animate-fade-in-up mb-6 font-display text-[40px] leading-tight font-extrabold tracking-tight text-on-surface opacity-0 md:text-[56px] lg:text-[64px]"
                    style="
                        animation-delay: 150ms;
                        animation-fill-mode: forwards;
                    "
                >
                    Galeri
                    <span
                        class="bg-gradient-to-r from-[#ac2471] to-[#d4af37] bg-clip-text text-transparent"
                        >Kue Kami</span
                    >
                </h1>

                <!-- Description -->
                <p
                    class="animate-fade-in-up mx-auto w-full max-w-[700px] font-body text-lg leading-relaxed text-on-surface-variant opacity-0 md:text-xl"
                    style="
                        animation-delay: 300ms;
                        animation-fill-mode: forwards;
                    "
                >
                    Temukan koleksi kue artisan, cupcake, dan dessert box buatan
                    tangan kami yang dirancang untuk perayaan termanis dalam
                    hidup Anda.
                </p>
            </div>
        </header>

        <!-- Two-column Layout -->
        <div
            class="mx-auto flex max-w-7xl flex-col items-start gap-8 px-4 py-12 md:px-16 md:py-16 lg:flex-row"
        >
            <!-- Mobile Filter Toggle (shows on small screens only) -->
            <button
                @click="showMobileFilters = !showMobileFilters"
                class="mb-2 flex w-full items-center justify-center gap-2 rounded-xl border border-[#ac2471]/30 bg-white/50 px-4 py-3 text-sm font-semibold text-[#ac2471] lg:hidden"
            >
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                >
                    <path d="M4 6h16M4 12h16M4 18h7" />
                </svg>
                {{
                    showMobileFilters
                        ? 'Sembunyikan Filter'
                        : 'Tampilkan Filter'
                }}
            </button>

            <!-- Sidebar Filter -->
            <aside
                :class="[
                    'glass-dark w-full shrink-0 rounded-2xl border border-primary-container/20 p-6 transition-all duration-300 lg:sticky lg:top-[100px] lg:w-1/4',
                    showMobileFilters ? 'block' : 'hidden lg:block',
                ]"
            >
                <h2
                    class="mb-6 hidden font-display text-xl font-bold text-[#ac2471] lg:block"
                >
                    Filter Pencarian
                </h2>

                <!-- Category Filter -->
                <div class="mb-8">
                    <h3
                        class="label-uppercase mb-4 block text-on-surface-variant"
                    >
                        Kategori
                    </h3>
                    <div class="flex flex-col gap-2">
                        <button
                            v-for="cat in categories"
                            :key="cat.value"
                            @click="selectedCategory = cat.value"
                            :class="[
                                'cursor-pointer rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-all duration-200',
                                selectedCategory === cat.value
                                    ? 'border-transparent bg-gradient-to-r from-[#ac2471] to-[#8b008b] text-white shadow-md'
                                    : 'border-outline-variant bg-white/50 text-on-surface-variant hover:border-[#ac2471]/50 hover:bg-white',
                            ]"
                        >
                            {{ cat.label }}
                        </button>
                    </div>
                </div>

                <!-- Price Range Inputs -->
                <div class="mb-8">
                    <h3
                        class="label-uppercase mb-4 block text-on-surface-variant"
                    >
                        Range Harga
                    </h3>

                    <div class="flex flex-col gap-3">
                        <div class="relative">
                            <span
                                class="absolute top-1/2 left-3 -translate-y-1/2 text-sm font-medium text-on-surface-variant"
                                >Rp</span
                            >
                            <input
                                type="number"
                                v-model.number="minPrice"
                                min="0"
                                placeholder="Harga Minimum"
                                class="w-full rounded-xl border border-outline-variant bg-white/50 py-2.5 pr-3 pl-9 text-sm transition-all outline-none focus:border-[#ac2471] focus:ring-2 focus:ring-[#ac2471]/20"
                            />
                        </div>
                        <div
                            class="text-center text-xs font-bold tracking-wider text-on-surface-variant uppercase"
                        >
                            Sampai
                        </div>
                        <div class="relative">
                            <span
                                class="absolute top-1/2 left-3 -translate-y-1/2 text-sm font-medium text-on-surface-variant"
                                >Rp</span
                            >
                            <input
                                type="number"
                                v-model.number="maxPrice"
                                min="0"
                                placeholder="Harga Maksimum"
                                class="w-full rounded-xl border border-outline-variant bg-white/50 py-2.5 pr-3 pl-9 text-sm transition-all outline-none focus:border-[#ac2471] focus:ring-2 focus:ring-[#ac2471]/20"
                            />
                        </div>
                    </div>
                </div>

                <!-- Reset Button & Count -->
                <div
                    class="flex flex-col gap-4 border-t border-outline-variant/30 pt-6"
                >
                    <div
                        class="flex items-center justify-between text-sm font-medium"
                    >
                        <span class="text-on-surface-variant"
                            >Menampilkan:</span
                        >
                        <span class="font-bold text-[#ac2471]"
                            >{{ filteredCakes.length }} Kue</span
                        >
                    </div>
                    <button
                        v-if="hasActiveFilters"
                        @click="resetFilters"
                        class="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#ac2471]/20 py-2.5 text-sm font-semibold text-[#ac2471] transition-all hover:border-[#ac2471] hover:bg-[#ac2471] hover:text-white"
                    >
                        <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                        >
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                        Reset Filter
                    </button>
                </div>
            </aside>

            <!-- Gallery Grid Content -->
            <main class="w-full flex-1 lg:w-3/4">
                <!-- Stagger entry container -->
                <TransitionGroup
                    tag="div"
                    name="stagger-grid"
                    class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3"
                    v-if="filteredCakes.length > 0"
                >
                    <GalleryCakeCard
                        v-for="cake in filteredCakes"
                        :key="cake.id"
                        :cake="cake"
                        class="stagger-item"
                    />
                </TransitionGroup>

                <!-- Empty State -->
                <div
                    v-else
                    class="flex flex-col items-center justify-center rounded-[24px] border border-outline-variant/30 bg-white/40 px-4 py-20 text-center"
                >
                    <div class="mb-6 rounded-full bg-surface-container p-6">
                        <svg
                            width="48"
                            height="48"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#ac2471"
                            stroke-width="1.5"
                        >
                            <path
                                d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 18a8 8 0 118-8 8 8 0 01-8 8zm1-13h-2v6h2zm0 8h-2v2h2z"
                            />
                        </svg>
                    </div>
                    <h3
                        class="mb-2 font-display text-xl font-bold text-on-surface"
                    >
                        Kue Tidak Ditemukan
                    </h3>
                    <p
                        class="mb-6 max-w-[448px] font-body text-sm leading-relaxed text-on-surface-variant"
                    >
                        Tidak ada koleksi kue yang sesuai dengan filter kategori
                        atau rentang harga yang dipilih. Cobalah untuk mereset
                        filter atau menyesuaikan rentang pencarian Anda.
                    </p>
                    <button
                        @click="resetFilters"
                        class="gradient-button rounded-full px-6 py-2.5 text-sm font-semibold text-on-primary shadow-sm transition-all duration-300 hover:scale-105"
                    >
                        Lihat Semua Koleksi
                    </button>
                </div>
            </main>
        </div>
    </MainLayout>
</template>

<style scoped>
/* Staggered load animation */
.stagger-grid-move,
.stagger-grid-enter-active,
.stagger-grid-leave-active {
    transition: all 0.4s ease;
}

.stagger-grid-enter-from,
.stagger-grid-leave-to {
    opacity: 0;
    transform: translateY(15px);
}

.stagger-grid-leave-active {
    position: absolute;
    /* optional: width could be set via js if needed, but absolute hides it from grid flow so items can slide */
}

.stagger-item {
    transition: all 0.4s ease;
}

/* Hero Animations */
@keyframes fade-in-up {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
@keyframes pulse-slow {
    0%,
    100% {
        opacity: 0.8;
        transform: scale(1);
    }
    50% {
        opacity: 0.4;
        transform: scale(1.05);
    }
}
.animate-fade-in-up {
    animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}
.animate-pulse-slow {
    animation: pulse-slow 8s ease-in-out infinite;
}
</style>
