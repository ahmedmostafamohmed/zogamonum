import { Component, AfterViewInit } from '@angular/core';
import { PageFlip } from 'page-flip';

@Component({
  selector: 'app-kitchens',
  templateUrl: './kitchens.component.html',
  styleUrls: ['./kitchens.component.css']
})
export class KitchensComponent implements AfterViewInit {
  pageFlip: any = null;
  currentPage = 1;
  totalPages = 0;

  images = [
    '../../assets/images/kitchens/k1.png',
    '../../assets/images/kitchens/k2.png',
    '../../assets/images/kitchens/k3.png',
    '../../assets/images/kitchens/k4.png',
    '../../assets/images/kitchens/k5.jpg',
    '../../assets/images/kitchens/k6.jpg',
    '../../assets/images/kitchens/k7.png',
    '../../assets/images/kitchens/k8.png',
    '../../assets/images/kitchens/k9.png',
    '../../assets/images/kitchens/k10.png',
    '../../assets/images/kitchens/k11.png',
  ];

  ngAfterViewInit(): void {
    const container = document.getElementById('flipbook')!;
    const width = container.clientWidth;
    const height = width * (4 / 3);

    this.pageFlip = new PageFlip(container, {
      width,
      height,
      size: 'stretch',
      showCover: true,
      maxShadowOpacity: 0.5,
      mobileScrollSupport: true
    });

    // تحميل الصفحات
    this.pageFlip.loadFromHTML(document.querySelectorAll('.page'));

    // تحديث رقم الصفحة عند التقليب
    this.pageFlip.on('flip', (e: any) => {
      this.currentPage = e.data + 1;
    });

    // حساب عدد الصفحات بعد التأكد من التحميل
    setTimeout(() => {
      this.totalPages = this.pageFlip.getPageCount();
    }, 300);
  }

  nextPage() {
    if (this.pageFlip) {
      this.pageFlip.flipNext();
    }
  }

  prevPage() {
    if (this.pageFlip) {
      this.pageFlip.flipPrev();
    }
  }

}
