<script setup>
import { computed } from 'vue'
import TravelLandingPage from './TravelLandingPage.vue'
import { useLang } from '../composables/useLang'

const props = defineProps({
  area: { type: Object, required: true },
})

const { t } = useLang()

const pickupAreas = [
  'Malang Kota',
  'Batu',
  'Singosari',
  'Lawang',
  'Karangploso',
  'Klojen',
  'Lowokwaru',
  'Sukun',
]

const parentRoute = {
  name: 'Travel Malang Surabaya',
  path: '/travel-malang-surabaya/',
}

const routeGuideSections = computed(() => props.area.guideSections || [])
const routeFaqs = computed(() => props.area.faqs || [])
const routeNotes = computed(() => [
  `Jalur tol utama: ${props.area.tollRoute}.`,
  ...(props.area.notes || []),
])
</script>

<template>
  <TravelLandingPage
    :key="area.path"
    :title="area.title"
    :subtitle="area.subtitle"
    :route-label="area.routeLabel"
    :booking-service="area.bookingService"
    :default-destination-override="area.destinationValue"
    :price-from="area.priceFrom"
    :pickup-areas="pickupAreas"
    :drop-areas="area.dropAreas"
    :schedule="area.schedule"
    :notes="routeNotes"
    :hero-image="area.heroImage"
    :faqs="routeFaqs"
    :guide-sections="routeGuideSections"
    :related-guides="area.relatedGuides"
    :parent-route="parentRoute"
    :show-surabaya-hub="true"
  />
</template>
