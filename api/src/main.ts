import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import session from 'express-session';
import passport from 'passport';
import { TypeormStore } from 'connect-typeorm';
import { Session } from './utils/typeorm';
import { AppDataSource } from './utils/typeorm/data-source';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { DataSource } from 'typeorm';

async function bootstrap() {
  const { PORT, COOKIE_SECRET } = process.env;
  const app = await NestFactory.create(AppModule) as NestExpressApplication;

  const dataSource = app.get(DataSource);
  const sessionRepository = dataSource.getRepository(Session);

  console.log('sessionRepository :', sessionRepository);
  app.setGlobalPrefix('api');
  app.enableCors({
    origin: ['http://localhost:5173'],
    credentials: true,
  });
  app.useGlobalPipes(new ValidationPipe());

  await AppDataSource.initialize();

  app.set('trust proxy', 'loopback');
  app.use(
    session({
      secret: COOKIE_SECRET!,
      saveUninitialized: false,
      resave: false,
      name: 'CHAT_APP_SESSION_ID',
      cookie: {
        maxAge: 86400000,
      },
      store: new TypeormStore().connect(sessionRepository)
    }),
  );

  app.use(passport.initialize());
  app.use(passport.session());

  const port = PORT ?? 3000;
  try {
    await app.listen(port, () => {
      console.log(`Running on Port ${port}`);
      console.log(
        `Running in ${process.env.ENVIRONMENT} mode: ${process.env.ENVIRONMENT_MESSAGE}`,
      );
    });
  } catch (err) {
    console.log(err);
  }
}
bootstrap();
