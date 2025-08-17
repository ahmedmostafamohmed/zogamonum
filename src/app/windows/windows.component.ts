import { Component } from '@angular/core';
import { Lightbox } from 'ngx-lightbox';

@Component({
  selector: 'app-windows',
  templateUrl: './windows.component.html',
  styleUrls: ['./windows.component.css']
})
export class WindowsComponent {
  // images = [
  //   { src: '../../assets/images/kitchens/k1.png', alt: 'صورة 1' },
  //   { src: '../../assets/images/kitchens/k2.png', alt: 'صورة 2' },
  //   { src: '../../assets/images/kitchens/k3.png', alt: 'صورة 3' }
  // ];

  albums: any[] = [];

constructor(private lightbox: Lightbox) {
  this.albums = [
    { src: 'assets/images/windows/w2.jpg', thumb: 'assets/images/windows/w2.jpg', caption: 'صورة 1' },
    { src: 'assets/images/windows/w3.jpg', thumb: 'assets/images/windows/w3.jpg', caption: 'صورة 2' },
    { src: 'assets/images/windows/w4.jpg', thumb: 'assets/images/windows/w4.jpg', caption: 'صورة 3' },
    { src: 'assets/images/windows/w5.jpg', thumb: 'assets/images/windows/w5.jpg', caption: 'صورة 4' },
    { src: 'assets/images/windows/w6.jpg', thumb: 'assets/images/windows/w6.jpg', caption: 'صورة 5' },
    { src: 'assets/images/windows/w7.jpg', thumb: 'assets/images/windows/w7.jpg', caption: 'صورة 6' },
    { src: 'assets/images/windows/w8.jpg', thumb: 'assets/images/windows/w8.jpg', caption: 'صورة 7' },
    { src: 'assets/images/windows/w9.jpg', thumb: 'assets/images/windows/w9.jpg', caption: 'صورة 8' },
    { src: 'assets/images/windows/w10.jpg', thumb: 'assets/images/windows/w10.jpg', caption: 'صورة 9' },
    { src: 'assets/images/windows/w11.jpg', thumb: 'assets/images/windows/w11.jpg', caption: 'صورة 10' },
    { src: 'assets/images/windows/w12.jpg', thumb: 'assets/images/windows/w12.jpg', caption: 'صورة 11' },
    { src: 'assets/images/windows/w13.jpg', thumb: 'assets/images/windows/w13.jpg', caption: 'صورة 12' },
    { src: 'assets/images/windows/w14.jpg', thumb: 'assets/images/windows/w14.jpg', caption: 'صورة 13' },
    { src: 'assets/images/windows/w16.jpg', thumb: 'assets/images/windows/w16.jpg', caption: 'صورة 15' },
    { src: 'assets/images/windows/w15.jpg', thumb: 'assets/images/windows/w15.jpg', caption: 'صورة 14' }
  ];
}

  openImage(index: number): void {
    this.lightbox.open(this.albums, index);
  }

  close(): void {
    this.lightbox.close();
  }
}
