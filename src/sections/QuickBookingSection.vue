<script setup>
import { reactive } from 'vue'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'

const emit = defineEmits(['submit'])

const booking = reactive({
  service: 'Travel Malang Juanda',
  car: 'Belum memilih',
  date: '',
  passengers: '',
  destination: '',
})

function submit() {
  emit('submit', { ...booking })
}
</script>

<template>
  <section id="cek-harga" class="relative z-10 -mt-6 px-4 lg:-mt-10 lg:px-6">
    <div class="mx-auto max-w-7xl rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-soft lg:p-7">
      <div class="grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
        <div>
          <p class="text-xs font-extrabold uppercase tracking-wider text-brand-800">Cek Harga Cepat</p>
          <h2 class="mt-1.5 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">Booking lebih cepat via WhatsApp</h2>
          <p class="mt-2 text-sm leading-6 text-slate-600">
            Isi rincian singkat. Tombol akan membuka format pesan otomatis ke admin Gunz Travel.
          </p>
        </div>

        <form class="grid gap-3 md:grid-cols-2 lg:grid-cols-12 lg:gap-3.5" @submit.prevent="submit">
          <label class="grid min-w-0 gap-1 lg:col-span-4">
            <span class="text-xs font-bold text-slate-700">Layanan</span>
            <select
              v-model="booking.service"
              class="h-12 w-full rounded-2xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-brand-700 focus:bg-white"
            >
              <optgroup label="Travel &amp; Bandara">
                <option>Travel Malang Juanda</option>
                <option>Travel Juanda Malang</option>
                <option>Travel Malang Surabaya</option>
              </optgroup>
              <optgroup label="Sewa Mobil + Driver">
                <option>Sewa Mobil Malang</option>
                <option>Sewa Hiace Malang</option>
                <option>Sewa Elf Malang</option>
              </optgroup>
              <optgroup label="Paket Wisata Jawa Timur">
                <option>Paket Wisata Bromo</option>
                <option>Paket Wisata B29 Lumajang</option>
                <option>Paket Wisata Tumpak Sewu</option>
                <option>Paket Wisata Kawah Ijen</option>
                <option>Tour Bromo - Tumpak Sewu - Ijen</option>
                <option>Paket Wisata Pantai Selatan Malang</option>
                <option>Paket Wisata Ranu Regulo</option>
                <option>City Tour Malang Batu</option>
                <option>Wisata Religi Malang</option>
              </optgroup>
            </select>
          </label>

          <label class="grid min-w-0 gap-1 lg:col-span-4">
            <span class="text-xs font-bold text-slate-700">Armada</span>
            <select
              v-model="booking.car"
              class="h-12 w-full rounded-2xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-brand-700 focus:bg-white"
            >
              <option>Belum memilih</option>
              <option>Avanza / Mobilio</option>
              <option>Innova Reborn</option>
              <option>Alphard / Vellfire</option>
              <option>Pajero / Fortuner VRZ</option>
              <option>Hiace Commuter / Premio</option>
              <option>Elf Long 18 Seat / 14 Seat</option>
            </select>
          </label>

          <label class="grid min-w-0 gap-1 lg:col-span-4">
            <span class="text-xs font-bold text-slate-700">Tanggal</span>
            <input
              v-model="booking.date"
              type="date"
              class="h-12 w-full rounded-2xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-brand-700 focus:bg-white"
            />
          </label>

          <label class="grid min-w-0 gap-1 lg:col-span-3">
            <span class="text-xs font-bold text-slate-700">Penumpang</span>
            <input
              v-model="booking.passengers"
              type="number"
              min="1"
              placeholder="Jumlah"
              class="h-12 w-full rounded-2xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-brand-700 focus:bg-white"
            />
          </label>

          <label class="grid min-w-0 gap-1 lg:col-span-5">
            <span class="text-xs font-bold text-slate-700">Tujuan / Titik Jemput</span>
            <input
              v-model="booking.destination"
              type="text"
              placeholder="Contoh: Juanda / Bromo / Tumpak Sewu"
              class="h-12 w-full rounded-2xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-brand-700 focus:bg-white"
            />
          </label>

          <button
            class="cta-glow flex h-12 items-center justify-center gap-2 self-end rounded-2xl bg-brand-500 px-6 py-3 text-sm font-extrabold text-ink-900 transition hover:bg-ink-900 hover:text-white md:col-span-2 lg:col-span-4"
            type="submit"
          >
            <font-awesome-icon :icon="faWhatsapp" class="text-lg" />
            Cek via WhatsApp
          </button>
        </form>
      </div>
    </div>
  </section>
</template>
