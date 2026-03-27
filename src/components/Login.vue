<template>
  <div
    class="bg-[#0b1326] min-h-screen flex items-center justify-center p-6 text-white"
  >
    <div class="w-full max-w-[420px]">
      <!-- Header -->
      <div class="text-center mb-10">
        <h1 class="text-3xl font-bold">Synthetix Console</h1>
        <p class="text-gray-400 text-sm mt-2">
          Access the Arithmetic API Environment
        </p>
      </div>

      <!-- Card -->
      <div class="bg-[#171f33] p-8 rounded-xl shadow-lg">
        <!-- Username -->
        <div class="mb-5">
          <label class="text-sm text-gray-400">Username</label>
          <input
            v-model="username"
            type="text"
            class="w-full mt-2 p-3 rounded bg-[#060e20] outline-none"
          />
        </div>

        <!-- Password -->
        <div class="mb-6">
          <label class="text-sm text-gray-400">Password</label>
          <input
            v-model="password"
            type="password"
            class="w-full mt-2 p-3 rounded bg-[#060e20] outline-none"
          />
        </div>

        <!-- Button -->
        <button
          @click="login"
          :disabled="loading"
          class="w-full bg-indigo-500 py-3 rounded font-bold hover:brightness-110 transition disabled:opacity-50"
        >
          {{ loading ? "Processing..." : "Login" }}
        </button>

        <!-- Go to Register -->
        <p class="text-center text-sm text-gray-400 mt-6">
          Don’t have an account?
          <span
            @click="$emit('go-register')"
            class="ml-2 text-indigo-400 cursor-pointer"
          >
            Register
          </span>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import API from "../services/api";

export default {
  data() {
    return {
      username: "",
      password: "",
      loading: false,
    };
  },

  methods: {
    async login() {
      if (!this.username || !this.password) {
        alert("Please fill all fields");
        return;
      }

      this.loading = true;

      try {
        const res = await API.post("/auth/login", {
          username: this.username,
          password: this.password,
        });

        localStorage.setItem("token", res.data.data.accessToken);

        this.$emit("login-success");
      } catch (err) {
        alert(err.response?.data?.message || "Login failed");
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>
