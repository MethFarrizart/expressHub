import { ref } from "vue";
import moment from "moment";

export function useDateTime() {
  const typingTimer = ref(null);
  const doneTypingInterval = ref(500);

  const dateTimeFormat = (dateValue) => {
    return moment(dateValue).format("MMM / DD / YYYY ~ h:mm:ss a");
  };

  const dateExpired = (dateValue) => {
    return moment(dateValue).format("MMM / DD/ YYYY");
  };

  return {
    typingTimer,
    doneTypingInterval,
    dateTimeFormat,
    dateExpired,
  };
}
