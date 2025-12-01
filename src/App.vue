<template>
  <div class="container">
    <h1>Daftar Stok Bahan Ajar</h1>

    <FilterSection
      :upbjj-list="data.upbjjList"
      :kategori-list="data.kategoriList"
      v-model:filter-upbjj="filterUpbjj"
      v-model:filter-kategori="filterKategori"
      v-model:filter-warning="filterStockWarning"
      v-model:sort-field="sortField"
      v-model:sort-order="sortOrder"
      @reset="resetFilters"
    />

    <FormBahanAjar
      :form-data="form"
      :edit-index="editIndex"
      @save="saveData"
      @reset-form="resetForm"
    />

    <TableBahanAjar
      :stok-data="data.stok"
      :filter-upbjj="filterUpbjj"
      :filter-kategori="filterKategori"
      :filter-warning="filterStockWarning"
      :sort-field="sortField"
      :sort-order="sortOrder"
      @edit="editData"
      @delete="deleteData"
    />
  </div>
</template>

<script>
import FilterSection from './components/FilterSection.vue'
import TableBahanAjar from './components/TableBahanAjar.vue'
import FormBahanAjar from './components/FormBahanAjar.vue'

export default {
  components: { FilterSection, TableBahanAjar, FormBahanAjar },
  data() {
    return {
      data: { stok: [], upbjjList: [], kategoriList: [] },
      form: { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: '' },
      editIndex: null,
      filterUpbjj: '',
      filterKategori: '',
      filterStockWarning: false,
      sortField: '',
      sortOrder: 'asc'
    }
  },
  methods: {
    async loadData() {
      try {
        const res = await fetch('./src/data/dataBahanAjar.json')
        this.data = await res.json()
      } catch (e) {
        console.error('Gagal memuat data JSON', e)
      }
    },
    editData(index) {
      this.editIndex = index
      this.form = { ...this.data.stok[index] }
    },
    saveData(newData) {
      if(this.editIndex !== null) {
        this.data.stok[this.editIndex] = { ...newData }
        this.editIndex = null
      } else {
        this.data.stok.push({ ...newData })
      }
      this.resetForm()
    },
    deleteData(index) {
      if(confirm('Apakah Anda yakin ingin menghapus data ini?')) {
        this.data.stok.splice(index, 1)
      }
    },
    resetForm() {
      this.form = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: '' }
      this.editIndex = null
    },
    resetFilters() {
      this.filterUpbjj = ''
      this.filterKategori = ''
      this.filterStockWarning = false
      this.sortField = ''
      this.sortOrder = 'asc'
    }
  },
  mounted() {
    this.loadData()
  }
}
</script>

<style>
.container { max-width: 1200px; margin: 0 auto; padding: 20px; font-family: Arial; }
h1 { text-align: center; margin-bottom: 20px; }
</style>
