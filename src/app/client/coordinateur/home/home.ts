import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderCoordinateur } from '../header/header';
import { FooterCoordinateur } from '../footer/footer';

@Component({
  selector: 'app-home-coordinateur',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderCoordinateur, FooterCoordinateur],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeCoordinateur {}
