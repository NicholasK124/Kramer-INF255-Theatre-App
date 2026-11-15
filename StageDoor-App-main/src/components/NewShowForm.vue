<script setup>
import { ref } from "vue";

const newShow = ref({
  showTitle: "",
  theatreCompany: "",
  theatreVenue: "",
  showType: "Musical",
  auditionStartDate: "",
  auditionEndDate: "",
  auditionStartTime: "",
  auditionEndTime: "",
  auditionInfo: "",
  website: "",
});

const error = ref("");
const message = ref("");
const submitting = ref(false);

const emit = defineEmits(["add"]);

function resetForm() {
  newShow.value = {
    showTitle: "",
    theatreCompany: "",
    theatreVenue: "",
    showType: "Musical",
    auditionDate: "",
    auditionStartTime: "",
    auditionEndTime: "",
    auditionInfo: "",
    website: "",
  };
}

async function submit() {
  error.value = "";
  message.value = "";
  submitting.value = true;

  try {
    const response = await fetch("/api/shows", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newShow.value),
    });

    if (!response.ok) {
      throw new Error("Could not add audition.");
    }

    message.value = "Audition added successfully!";

    resetForm();
    emit("add");
  } catch (err) {
    error.value = err.message;
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <form @submit.prevent="submit">
    <h2>Add an Audition Listing</h2>

    <label>
      Show Title
      <input v-model="newShow.showTitle" required />
    </label>

    <label>
      Theatre Company
      <input v-model="newShow.theatreCompany" required />
    </label>

    <label>
      Theatre Venue
      <input v-model="newShow.theatreVenue" required />
    </label>

    <label>
      Show Type
      <select v-model="newShow.showType">
        <option>Musical</option>
        <option>Play</option>
        <option>Radio Show</option>
        <option>Comedy</option>
        <option>Other</option>
      </select>
    </label>

    <label>
      Audition Start Date
      <input type="date" v-model="newShow.auditionStartDate" required />
    </label>

    <label>
      Audition End Date
      <input type="date" v-model="newShow.auditionEndDate" required />
    </label>

    <label>
      Audition Start Time
      <input v-model="newShow.auditionStartTime" placeholder="6:00 PM" />
    </label>

    <label>
      Audition End Time
      <input v-model="newShow.auditionEndTime" placeholder="9:00 PM" />
    </label>

    <label class="full-width">
      Audition Information
      <textarea
        v-model="newShow.auditionInfo"
        placeholder="Audition requirements and additional details..."
      ></textarea>
    </label>

    <label class="full-width">
      Theatre Website
      <input
        type="url"
        v-model="newShow.website"
        placeholder="https://example.com"
      />
    </label>

    <button type="submit" :disabled="submitting">
      {{ submitting ? "Submitting..." : "Add Audition" }}
    </button>

    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="message" class="message">{{ message }}</p>
  </form>
</template>

<style scoped>
form {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 1rem;
  padding: 1.25rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

h2 {
  width: 100%;
  margin: 0;
  font-size: 1.25rem;
}

label {
  display: flex;
  flex: 1 1 200px;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.9rem;
  font-weight: 600;
}

.full-width {
  flex-basis: 100%;
}

textarea {
  min-height: 80px;
  resize: vertical;
}

input,
select,
textarea {
  padding: 0.5rem;
  font: inherit;
}

form button {
  padding: 0.6rem 1rem;
}

.error {
  color: #c0392b;
}

.message {
  color: var(--primary);
}
</style>
