import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {
  public getHello(): string {
    return 'Meowwwwwwww';
  }

  public introduce(): string {
    return "My name is Tom, I'm a cat!";
  }
}
