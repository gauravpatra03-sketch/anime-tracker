import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Toast {
  message: string;
  type:
    | 'success'
    | 'warning'
    | 'error'
    | 'info'
    | 'confirm';
  confirmId?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  private toastSubject =
    new BehaviorSubject<Toast | null>(
      null
    );

  private confirmSubject =
    new BehaviorSubject<boolean | null>(
      null
    );

  toast$ =
    this.toastSubject.asObservable();

  show(
    message: string,
    type: Toast['type']
  ) {

    this.toastSubject.next({
      message,
      type
    });

    if (type !== 'confirm') {
      setTimeout(() => {
        this.toastSubject.next(null);
      }, 3000);
    }
  }

  success(message: string) {
    this.show(message, 'success');
  }

  warning(message: string) {
    this.show(message, 'warning');
  }

  error(message: string) {
    this.show(message, 'error');
  }

  info(message: string) {
    this.show(message, 'info');
  }

  confirm(message: string): Observable<boolean> {
    const confirmId = 'confirm-' + Date.now();
    this.toastSubject.next({
      message,
      type: 'confirm',
      confirmId
    });
    return new Observable<boolean>(observer => {
      const subscription = this.confirmSubject.asObservable().subscribe(result => {
        if (result !== null) {
          this.toastSubject.next(null);
          this.confirmSubject.next(null);
          observer.next(result);
          observer.complete();
        }
      });
      return {
        unsubscribe: () => subscription.unsubscribe()
      };
    });
  }

  confirmResponse(result: boolean) {
    this.confirmSubject.next(result);
  }
}
