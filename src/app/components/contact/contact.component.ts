import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faLocationArrow } from '@fortawesome/free-solid-svg-icons';
import { CommonModule } from '@angular/common';
import emailjs from 'emailjs-com';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    FontAwesomeModule,
    FormsModule,
    CommonModule
  ],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'] // fixed
})
export class ContactComponent {

  faLocationArrow = faLocationArrow;

  userEmail: string = '';
  subject: string = '';
  message: string = '';
  userName: string = '';
  success: boolean = false;
 failure: boolean = false;;

  ngOnInit(): void {
    window.scrollTo(0, 0);
  }

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.sendEmail();
      setTimeout(() => form.reset(), 3000);
    }
  }

  sendEmail() {
    const templateParams = {
      email: this.userEmail,
      name: this.userName,
      message: this.message,
      reply_to: this.userEmail
    };

    emailjs.send(
      'service_52m2fti', 
      'template_6ujozzn', 
      templateParams,
      '408LD0TbeUc7RPy2P' // <-- add your EmailJS public key here
    )
    .then(response => {
      console.log('SUCCESS!', response.status, response.text);
      this.success = true;
      setTimeout(() => this.success = false, 3000);
    })
    .catch(error => {
      console.error('FAILED...', error);
      this.failure = true;
      setTimeout(() => this.failure = false, 3000);
    });
  }
}
