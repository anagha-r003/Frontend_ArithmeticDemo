<template>
  <div
    class="min-h-screen bg-[#0b1326] text-white flex items-center justify-center p-6"
  >
    <div class="w-full max-w-2xl">
      <!-- Card -->
      <div class="flex rounded-xl overflow-hidden shadow-2xl">
        <!-- Left Panel -->
        <div
          class="hidden md:flex w-1/3 bg-[#222a3d] p-6 flex-col justify-between"
        >
          <div>
            <div class="w-10 h-1 bg-indigo-400 mb-4"></div>
            <h2 class="text-lg font-bold">Create API Identity</h2>
            <p class="text-sm text-gray-400 mt-2">Join the compute system</p>
          </div>

          <div class="text-xs text-gray-400 space-y-2">
            <p>✔ Secure</p>
            <p>✔ Verified</p>
          </div>
        </div>

        <!-- Form -->
        <div class="flex-1 bg-[#171f33] p-8">
          <h1 class="text-2xl font-bold mb-6">Register</h1>

          <!-- Username -->
          <div class="mb-4">
            <label class="text-xs text-gray-400">Username</label>
            <input
              v-model="username"
              type="text"
              class="w-full mt-2 p-3 rounded bg-[#060e20] outline-none"
            />
          </div>

          <!-- Password -->
          <div class="mb-4">
            <label class="text-xs text-gray-400">Password</label>
            <input
              v-model="password"
              type="password"
              class="w-full mt-2 p-3 rounded bg-[#060e20] outline-none"
            />

            <!-- 🔥 Password Strength -->
            <div v-if="password" class="mt-2">
              <!-- Bars -->
              <div class="flex gap-1">
                <div :class="barClass(1)"></div>
                <div :class="barClass(2)"></div>
                <div :class="barClass(3)"></div>
              </div>

              <!-- Label -->
              <p class="text-xs mt-1">Strength: {{ passwordStrength.label }}</p>
            </div>
          </div>

          <!-- Confirm Password -->
          <div class="mb-6">
            <label class="text-xs text-gray-400">Confirm Password</label>
            <input
              v-model="confirmPassword"
              type="password"
              class="w-full mt-2 p-3 rounded bg-[#060e20] outline-none"
            />
          </div>

          <!-- Button -->
          <button
            @click="register"
            :disabled="passwordStrength.level === 1"
            class="w-full bg-indigo-500 py-3 rounded font-bold hover:brightness-110 transition disabled:opacity-50"
          >
            Sign Up →
          </button>

          <!-- Back -->
          <p
            @click="$emit('go-login')"
            class="text-center text-sm text-indigo-400 mt-6 cursor-pointer hover:underline"
          >
            ← Back to Login
          </p>
        </div>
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
      confirmPassword: "",
    };
  },

  // 🔥 Password Strength Logic
  computed: {
    passwordStrength() {
      const p = this.password;

      if (!p) return { label: "", level: 0 };

      let strength = 0;

      if (p.length >= 6) strength++;
      if (/[A-Z]/.test(p)) strength++;
      if (/[0-9]/.test(p)) strength++;
      if (/[^A-Za-z0-9]/.test(p)) strength++;

      if (strength <= 1) return { label: "Weak", level: 1 };
      if (strength === 2) return { label: "Medium", level: 2 };
      return { label: "Strong", level: 3 };
    },
  },

  methods: {
    // 🎨 Strength bar colors
    barClass(level) {
      const base = "h-1 flex-1 rounded";

      if (this.passwordStrength.level >= level) {
        if (this.passwordStrength.level === 1) return base + " bg-red-500";
        if (this.passwordStrength.level === 2) return base + " bg-yellow-400";
        if (this.passwordStrength.level === 3) return base + " bg-green-500";
      }

      return base + " bg-gray-700";
    },

    // 🚀 Register logic
    async register() {
      if (!this.username || !this.password) {
        alert("Please fill all fields");
        return;
      }

      if (this.password !== this.confirmPassword) {
        alert("Passwords do not match");
        return;
      }

      try {
        await API.post("/auth/register", {
          username: this.username,
          password: this.password,
          confirmPassword: this.confirmPassword,
        });

        alert("Registration successful!");
        this.$emit("go-login");
      } catch (err) {
        alert(err.response?.data?.message || "Registration failed");
      }
    },
  },
};
</script>
