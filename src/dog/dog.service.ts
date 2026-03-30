import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
  public getHello(): string {
    return 'Woof woof!';
  }

  public introduce(): string {
    return "My name is Rex, I'm a dog!";
  }

  public modifyDetail(): string {
    return 'Modified';
  }
}
