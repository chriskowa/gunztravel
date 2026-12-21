const places = {
  Malang: ['Malang Kota', 'Lowokwaru', 'Singosari'],
  Surabaya: ['Surabaya Kota', 'Stasiun Gubeng', 'Stasiun Pasar Turi'],
  Batu: ['Hotel dan vila', 'Tempat wisata', 'Pusat Kota Batu'],
  Juanda: ['Terminal 1', 'Terminal 2'],
}

export const cityTransfers = [
  ['Surabaya', 'Malang', 'Dijemput di alamat atau stasiun di Surabaya dan diantar ke Malang. Jika naik kereta, sertakan nama stasiun dan jam tiba.', 'Share your Surabaya address or station and train arrival time for pickup to Malang.'],
  ['Surabaya', 'Batu', 'Dari Surabaya langsung ke hotel, vila, atau tempat wisata di Batu. Kirim nama penginapan dan titik jemput untuk cek tarif.', 'From Surabaya to your hotel, villa or attraction in Batu. Share your pickup and destination for a quote.'],
  ['Batu', 'Surabaya', 'Kami jemput di hotel, vila, atau tempat wisata di Batu. Jika mengejar kereta di Surabaya, beri tahu jam keberangkatan kereta.', 'Pickup at your hotel, villa or attraction in Batu. For a train connection in Surabaya, include your departure time.'],
  ['Juanda', 'Batu', 'Dari Bandara Juanda ke hotel, vila, atau tempat wisata di Batu. Sertakan terminal, nomor penerbangan, dan jam mendarat.', 'From Juanda Airport to your hotel, villa or attraction in Batu. Include terminal, flight number and landing time.'],
].map(([from, to, id, en]) => ({
  from, to, id, en, pickup: places[from], drop: places[to],
  path: '/travel-' + from.toLowerCase() + '-' + to.toLowerCase() + '/',
  image: from === 'Juanda' ? '/images/hero/juanda-airport.webp' : '/malang-surabaya.webp',
}))
