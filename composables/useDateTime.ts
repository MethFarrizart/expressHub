import { ref } from "vue";
import moment from "moment";

export function useDateTime() {
  const typingTimer = ref<null>(null);
  const doneTypingInterval = ref<number>(500);

  const dateTimeFormat = (dateValue: string) => {
    return moment(dateValue).format("MMM / DD / YYYY ~ h:mm:ss a");
  };

  const dateExpired = (dateValue: string) => {
    return moment(dateValue).format("MMM / DD/ YYYY");
  };

  return {
    typingTimer,
    doneTypingInterval,
    dateTimeFormat,
    dateExpired,
  };
}
