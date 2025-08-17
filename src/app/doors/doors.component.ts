import { Component } from '@angular/core';
import { Lightbox } from 'ngx-lightbox';

@Component({
  selector: 'app-doors',
  templateUrl: './doors.component.html',
  styleUrls: ['./doors.component.css']
})
export class DoorsComponent {
  albums: any[] = [];

constructor(private lightbox: Lightbox) {
  this.albums = [
    { src: 'assets/images/doors/d1.jpg', thumb: 'assets/images/doors/d1.jpg', caption: 'صورة 1' },
    { src: 'assets/images/doors/d2.jpg', thumb: 'assets/images/doors/d2.jpg', caption: 'صورة 2' },
    { src: 'assets/images/doors/d3.jpg', thumb: 'assets/images/doors/d3.jpg', caption: 'صورة 3' },
    { src: 'assets/images/doors/d4.gif', thumb: 'assets/images/doors/d4.gif', caption: 'صورة 4' },
    { src: 'assets/images/doors/d5.jpg', thumb: 'assets/images/doors/d5.jpg', caption: 'صورة 5' },
    { src: 'assets/images/doors/d6.gif', thumb: 'assets/images/doors/d6.gif', caption: 'صورة 6' },
    { src: 'assets/images/doors/d7.jpg', thumb: 'assets/images/doors/d7.jpg', caption: 'صورة 7' },
    { src: 'assets/images/doors/d8.jpg', thumb: 'assets/images/doors/d8.jpg', caption: 'صورة 8' },
    { src: 'assets/images/doors/d9.jpg', thumb: 'assets/images/doors/d9.jpg', caption: 'صورة 9' },
    { src: 'assets/images/doors/d10.jpg', thumb: 'assets/images/doors/d10.jpg', caption: 'صورة 10' },
    { src: 'assets/images/doors/d11.jpg', thumb: 'assets/images/doors/d11.jpg', caption: 'صورة 11' },
    { src: 'assets/images/doors/d12.jpg', thumb: 'assets/images/doors/d12.jpg', caption: 'صورة 12' },
    { src: 'assets/images/doors/d13.jpg', thumb: 'assets/images/doors/d13.jpg', caption: 'صورة 13' },
    { src: 'assets/images/doors/d14.jpg', thumb: 'assets/images/doors/d14.jpg', caption: 'صورة 15' },
    { src: 'assets/images/doors/d15.jpg', thumb: 'assets/images/doors/d15.jpg', caption: 'صورة 14' }
  ];
}

  openImage(index: number): void {
    this.lightbox.open(this.albums, index);
  }

  close(): void {
    this.lightbox.close();
  }
}
