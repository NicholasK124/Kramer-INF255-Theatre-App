<script setup>
import { ref, computed, onMounted } from "vue";
import AppHeader from "./components/AppHeader.vue";
import DisplayShows from "./components/DisplayShows.vue";
import NewShowForm from "./components/NewShowForm.vue";

const shows = ref([]);
const loading = ref(false);
const error = ref("");
const search = ref("");
const selectedType = ref("All");
const sortOrder = ref("soonest");

const showTypes = computed(() => {
  return ["All", ...new Set(shows.value.map((show) => show.showType))];
});

// Get the starting date, including for date ranges.
function getStartDate(dateString) {
  const match = dateString.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);

  if (!match) return new Date(8640000000000000);

  const [, year, month, day] = match;

  return new Date(Number(year), Number(month) - 1, Number(day));
}

// Search and filter auditions.
const filteredShows = computed(() => {
  let results = shows.value.filter((show) => {
    const searchText = search.value.toLowerCase();

    const matchesSearch =
      show.showTitle.toLowerCase().includes(searchText) ||
      show.theatreCompany.toLowerCase().includes(searchText) ||
      show.theatreVenue.toLowerCase().includes(searchText);

    const matchesType =
      selectedType.value === "All" || show.showType === selectedType.value;

    return matchesSearch && matchesType;
  });

  return results.sort((a, b) => {
    const dateA = getStartDate(a.auditionStartDate);
    const dateB = getStartDate(b.auditionEndDate);

    return sortOrder.value === "soonest" ? dateA - dateB : dateB - dateA;
  });
});

// Load audition listings from the database API.
async function loadShows() {
  loading.value = true;
  error.value = "";

  try {
    const response = await fetch("/api/shows");

    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }

    shows.value = await response.json();
  } catch (err) {
    error.value = "Couldn't load auditions. Please try again.";
    console.error(err);
  } finally {
    loading.value = false;
  }
}

onMounted(loadShows);
</script>

<template>
  <AppHeader app-name="StageDoor" :total="shows.length" />

  <NewShowForm @add="loadShows" />

  <div class="toolbar">
    <input
      v-model="search"
      placeholder="Search shows or theatre companies..."
    />

    <select v-model="selectedType">
      <option v-for="type in showTypes" :key="type" :value="type">
        {{ type }}
      </option>
    </select>

    <select v-model="sortOrder">
      <option value="soonest">Soonest auditions</option>
      <option value="latest">Latest auditions</option>
    </select>

    <button @click="loadShows" :disabled="loading">Reload</button>
  </div>

  <p v-if="loading">Loading auditions...</p>

  <p v-else-if="error" class="error">
    {{ error }}
  </p>

  <p v-else-if="filteredShows.length === 0">No auditions found.</p>

  <div v-else class="grid">
    <DisplayShows
      v-for="show in filteredShows"
      :key="show.showId"
      :show-data="show"
      @delete="loadShows"
    />
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin: 1.5rem 0;
}

.toolbar input {
  flex: 1;
  min-width: 200px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1rem;
}

.error {
  color: #c41401;
}
</style>
