import { NestFactory } from '@nestjs/core';
import { AppModule } from './src/app.module';
import { Callback, Context, Handler } from 'aws-lambda';
import serverless from 'serverless-http';
import express, { Express } from 'express';

// Cache del servidor entre invocaciones (reduce cold start)
let cachedServer: Handler | null = null;

async function bootstrapApp(): Promise<Handler> {
  const expressApp: Express = express();
  const nestApp = await NestFactory.create(AppModule, new (require('@nestjs/platform-express')).ExpressAdapter(expressApp), {
    logger: false,
  });
  await nestApp.init();
  return serverless(expressApp);
}

export default async function handler(event: any, context: Context, callback: Callback) {
  if (!cachedServer) {
    cachedServer = await bootstrapApp();
  }
  return (cachedServer as any)(event, context, callback);
}