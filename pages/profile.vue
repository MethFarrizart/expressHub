<template>
  <div>faeg</div>
</template>

<script setup lang="ts">
import type { PropType } from "vue";
import type { Props, Emits, Book } from "~/interfaceExport/type";
// const testProps = defineProps({
//   book: Object as PropType<Book>,
// });

const testProps = defineProps<Book>();
console.log(testProps);
</script>
