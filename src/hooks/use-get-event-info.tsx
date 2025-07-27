import { useState, useEffect } from "react";
import api from "@/lib/axios";
import { Event } from "@/types";

export function useEvento(eventoId: string) {
  const [evento, setEvento] = useState<Event | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [erro, setErro] = useState<boolean>(false);

  useEffect(() => {
    if (!eventoId) return;

    const fetchEvento = async () => {
      setLoading(true);
      setErro(false);

      try {
        const response = await api.get<Event[]>("/events", {
          params: { id: eventoId }
        });

        if (response.data.length === 0) {
          throw new Error("Evento não encontrado");
        }

        setEvento(response.data[0]);
      } catch (error) {
        alert(`Erro ao buscar evento: ${error}`);
        setErro(true);
      } finally {
        setLoading(false);
      }
    };

    fetchEvento();
  }, [eventoId]);

  return { evento, loading, erro };
}
