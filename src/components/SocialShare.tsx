import { Facebook, Twitter, Linkedin, Link, Check } from 'lucide-react';
import { useState } from 'react';
import { trackEvent } from '../utils/tracking';

interface SocialShareProps {
  url: string;
  title: string;
  description?: string;
}

export function SocialShare({ url, title }: SocialShareProps) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    whatsapp: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
  };

  const handleShare = (platform: string, link: string) => {
    trackEvent({
      event: 'social_share',
      category: 'Social',
      label: platform,
      data: {
        platform,
        content_title: title,
      },
    });

    window.open(link, '_blank', 'width=600,height=400');
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      
      trackEvent({
        event: 'link_copy',
        category: 'Social',
        label: 'Copy Link',
      });

      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-slate-600 text-sm mr-2">Compartilhar:</span>
      
      <button
        onClick={() => handleShare('Facebook', shareLinks.facebook)}
        className="w-10 h-10 bg-[#1877F2] hover:bg-[#166FE5] text-white rounded-lg flex items-center justify-center transition-colors"
        aria-label="Compartilhar no Facebook"
      >
        <Facebook className="w-5 h-5 fill-current" />
      </button>

      <button
        onClick={() => handleShare('Twitter', shareLinks.twitter)}
        className="w-10 h-10 bg-[#1DA1F2] hover:bg-[#1A94DA] text-white rounded-lg flex items-center justify-center transition-colors"
        aria-label="Compartilhar no Twitter"
      >
        <Twitter className="w-5 h-5 fill-current" />
      </button>

      <button
        onClick={() => handleShare('LinkedIn', shareLinks.linkedin)}
        className="w-10 h-10 bg-[#0A66C2] hover:bg-[#095196] text-white rounded-lg flex items-center justify-center transition-colors"
        aria-label="Compartilhar no LinkedIn"
      >
        <Linkedin className="w-5 h-5 fill-current" />
      </button>

      <button
        onClick={copyToClipboard}
        className="w-10 h-10 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg flex items-center justify-center transition-colors"
        aria-label="Copiar link"
      >
        {copied ? (
          <Check className="w-5 h-5" />
        ) : (
          <Link className="w-5 h-5" />
        )}
      </button>
    </div>
  );
}
