import 'reflect-metadata'
import { NestFactory } from '@nestjs/core'
import { PlacesModule } from './places.module'

async function start() {
  const app = await NestFactory.create(PlacesModule)
  await app.listen(3020, '127.0.0.1')
}
void start()
