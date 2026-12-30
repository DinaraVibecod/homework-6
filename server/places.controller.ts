import { Body, Controller, Get, Post } from '@nestjs/common'
import { PlacesService } from './places.service'

@Controller('places')
export class PlacesController {
  constructor(private readonly places: PlacesService) {}

  @Get()
  list() {
    return this.places.list()
  }

  @Post()
  add(@Body() body: { city?: unknown; country?: unknown }) {
    return this.places.add(body?.city, body?.country)
  }
}
