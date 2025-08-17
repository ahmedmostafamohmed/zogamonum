import { Component } from '@angular/core';
import { Lightbox } from 'ngx-lightbox';

@Component({
  selector: 'app-securitglass',
  templateUrl: './securitglass.component.html',
  styleUrls: ['./securitglass.component.css']
})
export class SecuritglassComponent {
  albums: any[] = [];

  constructor(private lightbox: Lightbox) {
    this.albums = [
      { src: 'assets/images/securite/sec1.jpg', thumb: 'assets/images/securite/sec1.jpg', caption: 'صورة 1' },
      { src: 'assets/images/securite/sec2.jpg', thumb: 'assets/images/securite/sec2.jpg', caption: 'صورة 2' },
      { src: 'assets/images/securite/sec3.jpg', thumb: 'assets/images/securite/sec3.jpg', caption: 'صورة 3' },
      { src: 'assets/images/securite/sec4.jpg', thumb: 'assets/images/securite/sec4.jpg', caption: 'صورة 4' },
      { src: 'assets/images/securite/sec5.jpg', thumb: 'assets/images/securite/sec5.jpg', caption: 'صورة 5' },
      { src: 'assets/images/securite/sec6.jpg', thumb: 'assets/images/securite/sec6.jpg', caption: 'صورة 6' },
      { src: 'assets/images/securite/sec7.jpg', thumb: 'assets/images/securite/sec7.jpg', caption: 'صورة 7' },
      { src: 'assets/images/securite/sec8.jpg', thumb: 'assets/images/securite/sec8.jpg', caption: 'صورة 8' },
      { src: 'assets/images/securite/sec9.jpg', thumb: 'assets/images/securite/sec9.jpg', caption: 'صورة 9' },
      { src: 'assets/images/securite/sec10.jpg', thumb: 'assets/images/securite/sec10.jpg', caption: 'صورة 10' },
      { src: 'assets/images/securite/sec11.jpg', thumb: 'assets/images/securite/sec11.jpg', caption: 'صورة 11' },
      { src: 'assets/images/securite/sec12.jpg', thumb: 'assets/images/securite/sec12.jpg', caption: 'صورة 12' },
      { src: 'assets/images/securite/sec13.jpg', thumb: 'assets/images/securite/sec13.jpg', caption: 'صورة 13' },
      { src: 'assets/images/securite/sec14.jpg', thumb: 'assets/images/securite/sec14.jpg', caption: 'صورة 15' },
      { src: 'assets/images/securite/sec15.jpg', thumb: 'assets/images/securite/sec15.jpg', caption: 'صورة 14' }
    ];
  }

  openImage(index: number): void {
    this.lightbox.open(this.albums, index);
  }

  close(): void {
    this.lightbox.close();
  }
}
