import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  public getHello(): string {
    return 'HellOoooooooo World!';
  }
  public getDetaisl(): string {
    return 'Here are my details!';
  }
}
