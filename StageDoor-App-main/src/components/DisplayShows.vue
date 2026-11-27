<script setup>
defineProps({
  showData: Object,
});

// Create the delete function
const deleteShow = (idToRemove) => {
  // Keep every item except the one matching the clicked ID
  shows.value = shows.value.filter((shows) => shows.id !== idToRemove);
};
</script>

<template>
  <div class="card">
    <div class="details">
      <span class="show-type">{{ showData.showType }}</span>

      <h2>{{ showData.showTitle }}</h2>

      <p class="company">{{ showData.theatreCompany }}</p>

      <div class="information">
        <p>
          <strong>Venue:</strong>
          {{ showData.theatreVenue }}
        </p>

        <p>
          <strong>Audition Dates:</strong>
          {{ showData.auditionStartDate }} – {{ showData.auditionEndDate }}
        </p>

        <p>
          <strong>Audition Times:</strong>
          {{ showData.auditionStartTime || "See website" }}
          <span v-if="showData.auditionEndTime">
            – {{ showData.auditionEndTime }}
          </span>
        </p>
      </div>

      <div class="audition-info">
        <h3>Audition Information</h3>
        <p>{{ showData.auditionInfo }}</p>
      </div>

      <div class="actions">
        <a
          v-if="showData.website"
          :href="showData.website"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit Theatre Website
        </a>
      </div>
      <div class="deleteShow">
        <button @click="" class="delete-button">Delete</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  padding: 1.25rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.details {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 0.75rem;
}

.card h2 {
  font-size: 1.4rem;
  margin: 0;
}

.card p {
  margin: 0;
  color: var(--muted);
  line-height: 1.5;
}

.show-type {
  align-self: flex-start;
  padding: 0.2rem 0.7rem;
  border-radius: 999px;
  background: #e3f1ec;
  color: var(--primary);
  font-size: 0.85rem;
  font-weight: 600;
}

.company {
  font-weight: 600;
}

.information {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.audition-info {
  border-top: 1px solid var(--border);
  padding-top: 0.75rem;
}

.audition-info h3 {
  font-size: 1rem;
  margin: 0 0 0.4rem;
}

.actions {
  margin-top: auto;
  padding-top: 1rem;
}

.actions a {
  display: inline-block;
  padding: 0.6rem 1rem;
  background: var(--primary);
  color: white;
  text-decoration: none;
  border-radius: var(--radius);
  font-weight: 600;
}

.actions a:hover {
  opacity: 0.85;
}
</style>
