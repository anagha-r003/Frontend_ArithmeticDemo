<template>
  <div
    class="min-h-screen bg-[#0b1326] text-white flex items-center justify-center p-6"
  >
    <button
      @click="logout"
      class="absolute top-6 right-6 bg-red-500 px-4 py-2 rounded hover:brightness-110 transition"
    >
      Logout
    </button>
    <div class="max-w-6xl w-full space-y-10">
      <!-- Title -->
      <div class="text-center">
        <p class="text-xs tracking-widest text-gray-400 uppercase">
          Precision Compute Engine
        </p>
        <h1 class="text-4xl font-bold mt-2">Execute Operations</h1>
      </div>

      <!-- Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <!-- Left Card -->
        <div class="lg:col-span-7 bg-[#171f33] p-8 rounded-xl space-y-6">
          <!-- Inputs -->
          <div class="grid grid-cols-2 gap-6">
            <input
              v-model="num1"
              type="number"
              placeholder="Number 1"
              class="p-4 rounded bg-[#060e20] w-full outline-none"
            />
            <input
              v-model="num2"
              type="number"
              placeholder="Number 2"
              class="p-4 rounded bg-[#060e20] w-full outline-none"
            />
          </div>

          <!-- Buttons -->
          <div class="grid grid-cols-4 gap-3">
            <button
              @click="calculate('add')"
              :class="
                activeOperation === 'add' ? 'bg-indigo-500' : 'bg-gray-500'
              "
              class="p-3 rounded hover:brightness-110"
            >
              + Add
            </button>

            <button
              @click="calculate('subtract')"
              :class="
                activeOperation === 'subtract' ? 'bg-indigo-500' : 'bg-gray-500'
              "
              class="p-3 rounded hover:brightness-110"
            >
              − Subtract
            </button>

            <button
              @click="calculate('multiply')"
              :class="
                activeOperation === 'multiply' ? 'bg-indigo-500' : 'bg-gray-500'
              "
              class="p-3 rounded hover:brightness-110"
            >
              × Multiply
            </button>

            <button
              @click="calculate('divide')"
              :class="
                activeOperation === 'divide' ? 'bg-indigo-500' : 'bg-gray-500'
              "
              class="p-3 rounded hover:brightness-110"
            >
              % Divide
            </button>
          </div>
        </div>

        <!-- Right Result Card -->
        <div class="lg:col-span-5">
          <div
            class="bg-gradient-to-br from-indigo-500 to-purple-600 p-8 rounded-xl h-full flex flex-col justify-center"
          >
            <p class="text-xs uppercase text-gray-200">System Output</p>

            <h1 class="text-6xl font-bold mt-2">
              {{ result }}
            </h1>

            <p class="text-sm mt-6 text-gray-200">✔ Verified Operation</p>
          </div>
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
      num1: "",
      num2: "",
      result: 0,
      activeOperation: "",
    };
  },
  methods: {
    async calculate(type) {
      this.activeOperation = type;
      if (this.num1 === "" || this.num2 === "") {
        alert("Please enter both numbers");
        return;
      }

      if (isNaN(this.num1) || isNaN(this.num2)) {
        alert("Only numbers are allowed");
        return;
      }
      try {
        const res = await API.get(`/api/${type}`, {
          params: {
            a: this.num1,
            b: this.num2,
          },
        });
        this.result = res.data.data;
      } catch (err) {
        if (err.response?.status === 401) {
          alert("Session expired. Please login again.");
          localStorage.removeItem("token");
          this.$emit("logout");
          return;
        }

        alert(err.response?.data?.message || "Error");
      }
    },
    logout() {
      localStorage.removeItem("token"); // remove token
      this.$emit("logout"); // go back to login
    },
  },
};
</script>
