import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common'; // Garante o funcionamento do *ngIf e *ngFor
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular'; // Garante o funcionamento dos componentes do Ionic

import { HomePageRoutingModule } from './home-routing.module';
import { HomePage } from './home.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    HomePageRoutingModule
  ],
  declarations: [HomePage]
})
export class HomePageModule {}