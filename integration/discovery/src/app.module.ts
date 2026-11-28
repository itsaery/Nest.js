import { Module } from '@nestjs/common';
import { DiscoveryModule } from '@nestjs/core';
import { MyWebhookModule } from './my-webhook/my-webhook.module.js';
import { WebhooksExplorer } from './webhooks.explorer.js';

/**
 * Módulo encargado de gestionar las rutas dinámicas mediante comodines (wildcards).
 * Registra el controlador responsable de manejar estas solicitudes.
 */

@Module({
  imports: [MyWebhookModule, DiscoveryModule],
  providers: [WebhooksExplorer],
})
export class AppModule {}
