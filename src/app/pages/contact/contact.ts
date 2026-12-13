import { Component, HostListener, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Icon } from '../../shared/icon/icon';
import { SERVICES } from '../../data/services';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, Icon],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private readonly fb = inject(FormBuilder);

  readonly services = SERVICES;
  readonly selectOpen = signal(false);
  readonly selectedService = signal('');
  readonly submitted = signal(false);
  readonly sent = signal(false);

  readonly form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    service: ['', Validators.required],
    city: [''],
    message: ['', Validators.required],
    privacy: [false, Validators.requiredTrue],
  });

  toggleSelect(): void {
    this.selectOpen.update((open) => !open);
  }

  choose(service: string): void {
    this.selectedService.set(service);
    this.form.controls.service.setValue(service);
    this.form.controls.service.markAsTouched();
    this.selectOpen.set(false);
  }

  isInvalid(control: string): boolean {
    const field = this.form.get(control);
    return !!field && field.invalid && (field.touched || this.submitted());
  }

  submit(): void {
    this.submitted.set(true);
    this.sent.set(false);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sent.set(true);
    this.submitted.set(false);
    this.selectOpen.set(false);
    this.form.reset();
    this.selectedService.set('');
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement | null;
    if (!target?.closest('.select-field')) {
      this.selectOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.selectOpen.set(false);
  }
}
