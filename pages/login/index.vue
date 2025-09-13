<template>
  <div class="box_login">
    <!-- <b-container class="rounded border shadow">
      <b-row>
        <b-col xl="6" lg="6" md="6" cols="6" class="p-0">
          <img
            src="/static/threeladies.jpg"
            class="position-relative w-100 h-100 object-fit-cover rounded-end"
          />
        </b-col>
        <b-col xl="6" lg="6" md="6" cols="6" class="p-4">
          <div align="center" style="margin-top: -30px">
            <img
              src="/static/EcoGrowLogo2.png"
              style="width: 35%; height: 35%; object-fit: cover"
            />
          </div>
          <h6 class="fw-bold text-center">
            {{ $t("welcome_to_ecogrow") }}
          </h6>
          <br />

          <b-form class="m-3">
            <b-form-group :label="$t('email_address')">
              <b-form-input
                v-model="form.email"
                type="email"
                :placeholder="$t('enter_your_email')"
                s
                class="pa-3"
                style="font-size: 15px"
              ></b-form-input>
            </b-form-group>

            <b-form-group :label="$t('password')">
              <b-form-input
                v-model="form.password"
                type="password"
                :placeholder="$t('enter_your_password')"
                style="font-size: 15px"
              ></b-form-input>
            </b-form-group>
            <div class="d-flex justify-content-end gap-2">
              <div>
                <b-button
                  class="w-xl-50 w-lg-50 w-md-50 w-sm-100"
                  type="submit"
                  @click="login"
                  style="background-color: #258c05; border-radius: 5px; font-size: 14px"
                  size="sm"
                >
                  {{ $t("sign_in") }}
                </b-button>
                <b-button
                  class="w-xl-50 w-lg-50 w-md-50 w-sm-100"
                  type="button"
                  @click="onReset"
                  variant="danger"
                  size="sm"
                  style="border-radius: 5px; font-size: 14px"
                >
                  {{ $t("reset") }}
                </b-button>
              </div>
            </div>
          </b-form>
        </b-col>
      </b-row>
    </b-container> -->
    <div class="min-h-screen flex items-center justify-center bg-gray-100">
      <div class="max-w-sm bg-white rounded-2xl shadow-xl p-6">
        <h1 class="text-2xl font-bold text-gray-800 text-center mb-6">Welcome Back</h1>

        <form class="space-y-4">
          <!-- username -->
          <div>
            <label for="username" class="block text-sm font-medium text-gray-700"
              >username</label
            >
            <input
              required
              v-model="form.username"
              class="mt-1 block w-full rounded-lg border border-gray-300 p-2.5 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <!-- Password -->
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700"
              >Password</label
            >
            <input
              v-model="form.password"
              required
              class="mt-1 block w-full rounded-lg border border-gray-300 p-2.5 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <!-- Remember + Forgot Password -->
          <div class="flex items-center justify-between text-sm">
            <label class="flex items-center gap-2">
              <input type="checkbox" class="rounded border-gray-300" />
              Remember me
            </label>
            <a href="#" class="text-blue-600 hover:underline">Forgot password?</a>
          </div>

          <!-- Submit Button -->
          <button
            type="button"
            @click="login()"
            class="w-full bg-blue-600 text-white py-2.5 rounded-lg shadow hover:bg-blue-700 focus:ring-4 focus:ring-blue-300"
          >
            Login
          </button>
        </form>

        <!-- Register Link -->
        <p class="text-center text-sm text-gray-600 mt-4">
          Don't have an account?
          <a href="#" class="text-blue-600 hover:underline">Sign up</a>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import { userRoute } from "~/composables/routes/user";

interface logInForm {
  username: string;
  password: string;
}

const form = reactive<logInForm>({
  username: "",
  password: "",
});

const login = async () => {
  await ifetch(userRoute.logIn, form);
};

const onReset = () => {
  (form.username = ""), (form.password = "");
  return;
};
</script>
