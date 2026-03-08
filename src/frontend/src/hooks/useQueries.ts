import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  message: string;
  serviceInterest: string;
}

export function useSubmitContactForm() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: ContactFormData) => {
      if (!actor) throw new Error("Backend not available");
      await actor.submitContactForm(
        data.name,
        data.phone,
        data.email,
        data.message,
        data.serviceInterest,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["submissions"] });
    },
  });
}
