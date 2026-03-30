import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  //http://localhost:3000/details
  @Get()
  public getHello(): string {
    return this.appService.getHello();
  }
  @Get('details')
  public getDetails(): string {
    return this.appService.getDetaisl();
  }
}
