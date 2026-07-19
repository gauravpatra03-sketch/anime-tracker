import { Component, OnInit, OnDestroy } from '@angular/core';
import {
  Toast,
  ToastService
} from 'src/app/core/services/toast.service';
import { Subject, timer } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-toast',
  templateUrl:
    './toast.component.html',
  styleUrls:
    ['./toast.component.css']
})
export class ToastComponent implements OnInit, OnDestroy {

  toast:
    Toast | null = null;

  isLeaving = false;

  private destroy$ = new Subject<void>();

  constructor(
    private toastService:
      ToastService
  ) {

    this.toastService.toast$
      .subscribe(
        toast => {
          this.isLeaving = false;
          this.toast = toast;

          // Auto-dismiss non-confirm toasts after 3 seconds
          if (toast && toast.type !== 'confirm') {
            timer(3000)
              .pipe(takeUntil(this.destroy$))
              .subscribe(() => {
                this.dismiss();
              });
          }
        }
      );
  }

  ngOnInit(): void {}

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  dismiss(): void {
    this.isLeaving = true;
    // Wait for slide-out animation to complete before clearing
    setTimeout(() => {
      this.toast = null;
      this.isLeaving = false;
    }, 300);
  }

  onConfirm(result: boolean): void {
    this.toastService.confirmResponse(result);
    this.dismiss();
  }
}