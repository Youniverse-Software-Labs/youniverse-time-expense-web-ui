import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { RouterLink } from '@angular/router';
import { AsyncPipe, CommonModule } from '@angular/common';
import { UserPermissionService } from '../../core/services/user-permission.service';
import { selectUser } from '../../store/user-store/user.selectors';
import { UserAuthService } from '../../core/services/user-auth.service';

@Component({
  selector: 'tec-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss'],
  imports: [RouterLink, AsyncPipe, CommonModule],
  standalone: true,
})
export class LandingComponent implements OnInit {
  welcomeMessage: string = 'Welcome to Youniverse!';
  welcomeMessages: string[] = [
    'Welcome to Youniverse.',
    'Discover Youniverse.',
    'Ready for Youniverse?',
  ];

  protected user$ = this.store.select(selectUser);
  constructor(
    protected permissionService: UserPermissionService,
    protected userAuthService: UserAuthService,
    private store: Store
  ) {}

  ngOnInit(): void {
    this.randomizeWelcomeMessage();
  }

  randomizeWelcomeMessage() {
    this.welcomeMessage =
      this.welcomeMessages[
        Math.floor(Math.random() * this.welcomeMessages.length)
      ];
  }
}
