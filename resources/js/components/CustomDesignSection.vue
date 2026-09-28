<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
</script>

<template>
    <section
        id="custom-design"
        class="bg-surface-container-high py-16 md:py-24"
    >
        <div class="mx-auto max-w-3xl px-4 text-center md:px-16">
            <!-- Headline -->
            <h2
                class="mb-5 font-display text-[28px] leading-[34px] font-bold tracking-tight text-on-surface md:text-[36px] md:leading-[44px]"
            >
                Punya Desain Kue<br />Impian?
            </h2>

            <!-- Body Text -->
            <p
                class="mx-auto mb-10 w-full font-body text-base leading-relaxed text-on-surface-variant md:text-lg"
            >
                Tim pastry chef ahli kami siap mewujudkan imajinasi Anda. Dari
                profil rasa kustom hingga desain yang menakjubkan.
            </p>

            <!-- CTA Buttons -->
            <div
                class="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
            >
                <Link
                    href="/custom-designer"
                    class="gradient-button inline-flex w-full items-center justify-center rounded-lg border border-[#d4af37] px-8 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-lg sm:w-auto sm:min-w-80"
                >
                    Mulai Desain<br class="sm:hidden" />
                    Anda
                </Link>
            </div>
        </div>
    </section>
</template>
