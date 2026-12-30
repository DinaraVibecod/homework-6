import { Injectable, BadRequestException } from '@nestjs/common'

@Injectable()
export class PlacesService {
  private readonly places: { id: number; city: string; country: string }[] = []
  private nextId = 1

  list() {
    return this.places
  }

  add(city: unknown, country: unknown = '') {
    if (typeof city !== 'string' || !city.trim()) {
      throw new BadRequestException('Введите название города')
    }
    if (typeof country !== 'string') {
      throw new BadRequestException('Страна должна быть строкой')
    }
    if (city.trim().length > 90 || country.trim().length > 90) {
      throw new BadRequestException('Допустимо до 90 символов в каждом поле')
    }
    const place = { id: this.nextId++, city: city.trim(), country: country.trim() }
    this.places.push(place)
    return place
  }
}
