<template>
  <div>
    <section>
      <BaseCard>
        <h2>Page Not Found!</h2>
        <p>
          This page could not be found - maybe check out all our
          <router-link :to="{ name: 'Coaches' }">coaches</router-link>.
        </p>
      </BaseCard>
    </section>
  </div>
</template>

<script>
export default {
  // Your script logic goes here
};
</script>

<style scoped>
/* Your styles for this component */
</style>
