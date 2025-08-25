<template>
  <header>
    <nav><router-link to="/">Find a Teacher</router-link></nav>
    <ul>
      <li><router-link :to="{ name: 'Coaches' }">All Teachers</router-link></li>
      <li v-if="isLoggedIn">
        <router-link :to="{ name: 'Requests' }">Requests</router-link>
      </li>
      <li v-else>
        <router-link :to="{ name: 'Auth' }">Login</router-link>
      </li>
      <li v-if="isLoggedIn">
        <BaseButton @click="logout">Logout</BaseButton>
      </li>
    </ul>
  </header>
</template>

<script>
export default {
  computed: {
    isLoggedIn() {
      return this.$store.getters.isAuthenticated;
    },
    isCoach() {
      return this.$store.getters['coaches/isCoach'];
    },
  },
  methods: {
    logout() {
      this.$store.dispatch('logout');
      this.$router.replace({ name: 'Coaches' });
    },
  },
};
</script>

<style scoped>
header {
  width: 100%;
  height: 5rem;
  background-color: #3d008d;
  display: flex;
  justify-content: center;
  align-items: center;
}

header a {
  text-decoration: none;
  color: #f391e3;
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border: 1px solid transparent;
}

a:active,
a:hover,
a.router-link-active {
  border: 1px solid #f391e3;
}

h1 {
  margin: 0;
}

h1 a {
  color: white;
  margin: 0;
}

h1 a:hover,
h1 a:active,
h1 a.router-link-active {
  border-color: transparent;
}

header nav {
  width: 90%;
  margin: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

header ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  justify-content: center;
  align-items: center;
}

li {
  margin: 0 0.5rem;
}
</style>
