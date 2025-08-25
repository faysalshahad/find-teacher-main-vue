<template>
  <div>
    <section>
      <BaseCard>
        <h2>Register as a Teacher</h2>
        <CoachForm @save-data="saveData"></CoachForm>
      </BaseCard>
    </section>
  </div>
</template>

<script>
import CoachForm from '@/components/coaches/CoachForm.vue';

export default {
  components: {
    CoachForm,
  },
  computed: {},
  methods: {
    // Make the method async
    saveData(data) {
      // Await the dispatch and get the returned userId
      this.$store.dispatch('coaches/registerCoach', data);
      this.$router.replace({ name: 'Coaches' });
    },
  },
};
</script>

<style scoped></style>
