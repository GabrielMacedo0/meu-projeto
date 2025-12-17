// Tracking utilities for conversion pixels and analytics

export interface TrackingEvent {
  event: string;
  category?: string;
  label?: string;
  value?: number;
  data?: Record<string, any>;
}

/**
 * Track conversion events
 * This can be integrated with Google Analytics, Facebook Pixel, etc.
 */
export function trackEvent({ event, category, label, value, data }: TrackingEvent) {
  // Console log for development
  console.log('📊 Tracking Event:', { event, category, label, value, data });

  // Google Analytics 4 (gtag)
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', event, {
      event_category: category,
      event_label: label,
      value: value,
      ...data,
    });
  }

  // Facebook Pixel
  if (typeof window !== 'undefined' && (window as any).fbq) {
    (window as any).fbq('track', event, data);
  }

  // Google Tag Manager
  if (typeof window !== 'undefined' && (window as any).dataLayer) {
    (window as any).dataLayer.push({
      event,
      eventCategory: category,
      eventLabel: label,
      eventValue: value,
      ...data,
    });
  }

  // You can add more tracking services here:
  // - LinkedIn Insight Tag
  // - TikTok Pixel
  // - Twitter Pixel
  // - Custom tracking endpoints
}

/**
 * Track page views
 */
export function trackPageView(url: string, title?: string) {
  trackEvent({
    event: 'page_view',
    data: {
      page_path: url,
      page_title: title,
    },
  });
}

/**
 * Track e-book related events
 */
export const ebookTracking = {
  bannerView: () => {
    trackEvent({
      event: 'ebook_banner_view',
      category: 'Ebook',
      label: 'Banner exibido',
    });
  },

  bannerClick: () => {
    trackEvent({
      event: 'ebook_banner_click',
      category: 'Ebook',
      label: 'Clique no banner',
    });
  },

  modalOpen: () => {
    trackEvent({
      event: 'ebook_modal_open',
      category: 'Ebook',
      label: 'Modal de e-book aberto',
    });
  },

  formStart: () => {
    trackEvent({
      event: 'ebook_form_start',
      category: 'Ebook',
      label: 'Começou a preencher formulário',
    });
  },

  formSubmit: (email?: string) => {
    trackEvent({
      event: 'ebook_download',
      category: 'Ebook',
      label: 'E-book baixado com sucesso',
      value: 1,
      data: {
        lead_type: 'ebook',
        email_domain: email ? email.split('@')[1] : undefined,
      },
    });

    // Facebook Pixel - Lead event
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'Lead', {
        content_name: '10 Estratégias para Turbinar Sua Carreira',
        content_category: 'ebook',
      });
    }
  },

  ctaClick: (location: string) => {
    trackEvent({
      event: 'ebook_cta_click',
      category: 'Ebook',
      label: `CTA clicado - ${location}`,
      data: {
        cta_location: location,
      },
    });
  },
};

/**
 * Track blog related events
 */
export const blogTracking = {
  postView: (postTitle: string, postId: number) => {
    trackEvent({
      event: 'blog_post_view',
      category: 'Blog',
      label: postTitle,
      data: {
        post_id: postId,
        post_title: postTitle,
      },
    });
  },

  postClick: (postTitle: string, postId: number) => {
    trackEvent({
      event: 'blog_post_click',
      category: 'Blog',
      label: postTitle,
      data: {
        post_id: postId,
      },
    });
  },
};

/**
 * Track CTA button clicks
 */
export function trackCTA(ctaName: string, location: string) {
  trackEvent({
    event: 'cta_click',
    category: 'CTA',
    label: `${ctaName} - ${location}`,
    data: {
      cta_name: ctaName,
      cta_location: location,
    },
  });
}
