import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderResponsable } from '../header/header';
import { FooterResponsable } from '../footer/footer';

@Component({
  selector: 'app-home-responsable',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderResponsable, FooterResponsable],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeResponsable {}
