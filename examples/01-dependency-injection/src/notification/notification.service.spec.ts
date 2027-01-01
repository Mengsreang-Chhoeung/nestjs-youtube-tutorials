import { Test } from '@nestjs/testing';
import { describe, expect, it } from 'vitest';
import { MessageSender } from './message-sender.js';
import { NotificationModule } from './notification.module.js';
import { NotificationService } from './notification.service.js';

const fakeSender: MessageSender = {
  send: (to, text) => `FAKE to ${to}: ${text}`,
};

describe('NotificationService', () => {
  it('can be tested without NestJS, because we pass the dependency in', () => {
    const service = new NotificationService(fakeSender);

    expect(service.welcome('Dara')).toBe('FAKE to Dara: Welcome, Dara!');
  });

  it('receives EmailSender from the NestJS container', async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [NotificationModule],
    }).compile();

    const service = moduleRef.get(NotificationService);

    expect(service.welcome('Dara')).toBe('EMAIL to Dara: Welcome, Dara!');
  });

  it('receives a replacement when the provider is overridden', async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [NotificationModule],
    })
      .overrideProvider(MessageSender)
      .useValue(fakeSender)
      .compile();

    const service = moduleRef.get(NotificationService);

    expect(service.welcome('Dara')).toBe('FAKE to Dara: Welcome, Dara!');
  });
});
