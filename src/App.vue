<script setup>
import { ref } from "vue";
import Login from "./components/Login.vue";
import Register from "./components/Register.vue";
import Dashboard from "./components/Dashboard.vue";

const page = ref("login"); // login | register | dashboard

const isLoggedIn = !!localStorage.getItem("token");
if (isLoggedIn) page.value = "dashboard";
</script>

<template>
  <Login
    v-if="page === 'login'"
    @login-success="page = 'dashboard'"
    @go-register="page = 'register'"
  />

  <Register v-else-if="page === 'register'" @go-login="page = 'login'" />

  <Dashboard v-else @logout="page = 'login'" />
</template>
