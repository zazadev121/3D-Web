import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from '../../services/message.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  contactForm: FormGroup;
  status: 'idle' | 'loading' | 'success' | 'error' | 'invalid' = 'idle';

  constructor(
    private fb: FormBuilder,
    private messageService: MessageService
  ) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required]
    });

    // Reset invalid status when user starts correcting the fields
    this.contactForm.valueChanges.subscribe(() => {
      if (this.status === 'invalid') {
        this.status = 'idle';
      }
    });
  }

  onSubmit(): void {
    if (this.contactForm.valid) {
      this.status = 'loading';
      const { name, email, message } = this.contactForm.value;

      this.messageService.sendMessage(name, email, message).subscribe({
        next: () => {
          this.status = 'success';
          this.contactForm.reset();
          setTimeout(() => (this.status = 'idle'), 5000);
        },
        error: (err) => {
          console.error('Error sending message:', err);
          this.status = 'error';
        },
      });
    } else {
      this.status = 'invalid';
      this.contactForm.markAllAsTouched();
    }
  }
}
