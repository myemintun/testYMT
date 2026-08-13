import React, { useEffect } from 'react';
import { MessageSquare } from 'lucide-react';

export const DisqusForum: React.FC = () => {
  useEffect(() => {
    // Set disqus_config if needed
    (window as any).disqus_config = function (this: any) {
      this.page.url = window.location.href;
      this.page.identifier = window.location.pathname || 'tradingview-disqus-forum';
    };

    // Load Disqus Embed script
    const embedScriptId = 'disqus-embed-script';
    if (!document.getElementById(embedScriptId)) {
      const d = document;
      const s = d.createElement('script');
      s.id = embedScriptId;
      s.src = 'https://agentic-ai-mnm.disqus.com/embed.js';
      s.setAttribute('data-timestamp', (+new Date()).toString());
      (d.head || d.body).appendChild(s);
    } else if ((window as any).DISQUS) {
      // Reset Disqus if navigating or updating
      (window as any).DISQUS.reset({
        reload: true,
        config: function (this: any) {
          this.page.url = window.location.href;
          this.page.identifier = window.location.pathname || 'tradingview-disqus-forum';
        },
      });
    }

    // Load Disqus Count script
    const countScriptId = 'dsq-count-scr';
    if (!document.getElementById(countScriptId)) {
      const s = document.createElement('script');
      s.id = countScriptId;
      s.src = '//agentic-ai-mnm.disqus.com/count.js';
      s.async = true;
      (document.head || document.body).appendChild(s);
    }
  }, []);

  return (
    <section className="w-full py-12 bg-[#101419] border-t border-[#363A45]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center gap-2 mb-6 pb-4 border-b border-[#363A45]">
          <MessageSquare className="w-5 h-5 text-[#2962ff]" />
          <h3 className="font-headline-md text-xl text-white font-bold">
            Community Discussion Forum
          </h3>
          <span className="ml-auto text-xs text-[#787B86] font-numerical-data">
            Powered by Disqus
          </span>
        </div>

        {/* Disqus Embed Thread */}
        <div className="bg-[#181c22] border border-[#363A45] rounded-xl p-6 min-h-[300px]">
          <div id="disqus_thread"></div>
          <noscript>
            Please enable JavaScript to view the{' '}
            <a href="https://disqus.com/?ref_noscript" className="text-[#2962ff] underline">
              comments powered by Disqus.
            </a>
          </noscript>
        </div>
      </div>
    </section>
  );
};
