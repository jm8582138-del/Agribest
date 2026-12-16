
import { Injectable } from '@nestjs/common';

@Injectable()
export class OdooService {
  private readonly odooUrl = process.env.ODOO_URL;
  private readonly apiKey = process.env.ODOO_API_KEY;

  async testConnection() {
    if (!this.odooUrl || !this.apiKey) {
      throw new Error('Faltan las variables ODOO_URL u ODOO_API_KEY');
    }

    const response = await fetch(
      `${this.odooUrl}/json/2/res.partner/search`,
      {
        method: 'POST',
        headers: {
          Authorization: `bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          domain: [],
          limit: 1,
        }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        `Error de conexión con Odoo: HTTP ${response.status}`,
      );
    }

    return {
      status: response.status,
      data,
    };
  }

  async getContacts(limit = 100, offset = 0) {
    if (!this.odooUrl || !this.apiKey) {
      throw new Error('Faltan las variables ODOO_URL u ODOO_API_KEY');
    }

    const pageSize = Math.min(
      200,
      Math.max(1, Math.floor(Number(limit) || 100)),
    );

    const pageOffset = Math.max(
      0,
      Math.floor(Number(offset) || 0),
    );

    const response = await fetch(
      `${this.odooUrl}/json/2/res.partner/search_read`,
      {
        method: 'POST',
        headers: {
          Authorization: `bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          domain: [],
          fields: ['id', 'name', 'email', 'phone'],
          limit: pageSize + 1,
          offset: pageOffset,
          order: 'id asc',
        }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        `Odoo devolvió HTTP ${response.status}: ${JSON.stringify(data)}`,
      );
    }

    if (!Array.isArray(data)) {
      throw new Error(
        'Odoo no devolvió una lista de contactos válida.',
      );
    }

    const hasMore = data.length > pageSize;
    const contacts = data.slice(0, pageSize);

    return {
      status: response.status,
      data: contacts,
      pagination: {
        limit: pageSize,
        offset: pageOffset,
        count: contacts.length,
        hasMore,
        nextOffset: hasMore
          ? pageOffset + contacts.length
          : null,
      },
    };
  }
}
