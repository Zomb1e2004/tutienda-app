import { dbService } from "../../../shared/services/base.service";

import type { Client } from "../models/client.model";

const store = "clients";

export const clientService = {
  getAll: () => {
    return dbService.getAll<Client>(store);
  },

  async getFirst(limit: number = 10) {
    const clients = await dbService.getAll<Client>(store);

    return clients
      .sort(
        (a, b) =>
          new Date(b.registeredAt).getTime() -
          new Date(a.registeredAt).getTime(),
      )
      .slice(0, limit);
  },

  async getById(id: string) {
    return dbService.getById<Client>(store, id);
  },

  async save(client: Client) {
    return dbService.save(store, client);
  },

  async update(id: string, data: Partial<Client>) {
    const client = await dbService.getById<Client>(store, id);

    if (!client) throw new Error("Cliente inexistente.");

    const updated: Client = {
      ...client,
      ...data,
    };

    return dbService.save(store, updated);
  },

  async getByName(name: string) {
    const clients = await dbService.getAll<Client>(store);
    const search = name.toLowerCase().trim();

    return clients.find((client) =>
      `${client.firstnames} ${client.lastnames}`.toLowerCase().includes(search),
    );
  },
};
