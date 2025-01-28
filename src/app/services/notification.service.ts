import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

interface Notification {
  message: string;
  type: 'success' | 'error';
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notification = new BehaviorSubject<Notification | null>(null);
  notification$ = this.notification.asObservable();

  constructor() { }

  showSuccess(message: string) {
    this.notification.next({ message, type: 'success' });
    this.hideAfterDelay();
  }

  showError(message: string) {
    this.notification.next({ message, type: 'error' });
    this.hideAfterDelay();
  }

  private hideAfterDelay(delay: number = 2000) {
    setTimeout(() => {
      this.notification.next(null);
    }, delay);
  }
}
