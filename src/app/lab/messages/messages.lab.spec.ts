import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MessagesForLab } from './messages.lab';
import { MessageService } from '../../services/message/message.service';
import { provideZonelessChangeDetection } from '@angular/core';

describe('message component (for lab) testing:', () => {
  let component: MessagesForLab;
  let fixture: ComponentFixture<MessagesForLab>;
  let messageService: MessageService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MessagesForLab],
      providers: [MessageService, provideZonelessChangeDetection()],
    });

    messageService = TestBed.inject(MessageService);
    fixture = TestBed.createComponent(MessagesForLab);
    component = fixture.componentInstance;
  });

  it('expect component template to be empty', () => {
    fixture.detectChanges();
    const container = fixture.nativeElement.querySelector('#container');
    expect(container).toBeNull();
  });

  it('"then expect div.msg to have the messages after setting it', () => {
    messageService.add('message 1');
    messageService.add('message 2');
    fixture.detectChanges();

    const messages = fixture.nativeElement.querySelectorAll('.msg');
    expect(messages.length).toBe(2);
    expect(messages[0].textContent).toContain('message 1');
    expect(messages[1].textContent).toContain('message 2');
  });
});
