import type { Client } from "../../modules/clients/models/client.model";

export function getClientGroups(allClients: Client[]) {
  const now = new Date();

  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const activeClients = allClients.filter((client) => client.status === true);

  const inactiveClients = allClients.filter(
    (client) => client.status === false,
  );

  const monthlyClients = allClients.filter((client) => {
    const date = new Date(client.registeredAt);

    return (
      date.getMonth() === currentMonth && date.getFullYear() === currentYear
    );
  });

  const topClients = [...allClients]
    .filter((client) => client.totalPurchases > 0)
    .sort((a, b) => b.totalPurchases - a.totalPurchases);

  return {
    activeClients,
    inactiveClients,
    monthlyClients,
    topClients,
  };
}
