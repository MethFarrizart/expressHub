<template>
  <div class="box_login">
    <b-container class="rounded border shadow">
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
    </b-container>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
import cookie from "js-cookie";

const form = reactive({
  email: "",
  password: "",
});

const login = () => {};

const onReset = () => {
  form.email = ""; // Reset email
  form.password = "";
  return;
};
</script>

<style lang="css" scoped>
.three-btn-style {
  border-radius: 12px;
  font-weight: bold;
}
</style>
