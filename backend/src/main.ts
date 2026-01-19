import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: 'http://localhost:5173',
    methods: 'GET,POST,PUT,DELETE',
    credentials: true,
  });

  const config = new DocumentBuilder()
    .setTitle('Box Manager API')
    .setDescription('API для управления продуктами и коробками')
    .setVersion('1.0')
    .addTag('products')
    .addTag('boxes')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  app.getHttpAdapter().get('/', (req, res) => {
    res.json({
      message: 'Box Manager API is running!',
      version: '1.0',
      endpoints: {
        products: '/products',
        boxes: '/boxes',
        statistics: '/statistics',
        reports: '/reports',
        swagger: '/api',
      },
    });
  });

  await app.listen(3000);
  console.log('✅ Backend запущен: http://localhost:3000');
  console.log('📚 Swagger docs: http://localhost:3000/api');
}
bootstrap();
