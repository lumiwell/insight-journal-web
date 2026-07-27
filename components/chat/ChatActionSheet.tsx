import { Droplet, Sparkles } from 'lucide-react';
import ActionSheet from '@/components/ui/ActionSheet';
import { useAuth } from '@/context/AuthContext';

interface ChatActionSheetProps {
  showActionSheet: boolean;
  setShowActionSheet: (val: boolean) => void;
  canGenerate: boolean;
  hasUnprocessed: boolean;
  handleGenerateDiary: (isFromCurtain: boolean) => void;
  sessionId: string;
  setErrorMsg: (msg: string) => void;
  messages: any[];
}

export default function ChatActionSheet({
  showActionSheet,
  setShowActionSheet,
  canGenerate,
  hasUnprocessed,
  handleGenerateDiary,
  setErrorMsg,
  messages
}: ChatActionSheetProps) {
  const { user } = useAuth();
  const hasQuota = user ? user.quota > 0 : true; // Guest users might have limits handled by backend

  return (
    <ActionSheet 
      isOpen={showActionSheet} 
      onClose={() => setShowActionSheet(false)}
      zIndexBase={60} // Keep original z-index context for ChatUI
    >
      <div className="max-w-md mx-auto flex justify-center px-2">
              <button
                type="button"
                onClick={() => {
                  if (user !== null && !hasQuota) {
                    setErrorMsg("探索机会已用完");
                    setShowActionSheet(false);
                  } else if (!canGenerate) {
                    setErrorMsg("至少 2 轮对话才能生成日记");
                    setShowActionSheet(false);
                  } else {
                    handleGenerateDiary(false);
                    setShowActionSheet(false);
                  }
                }}
                className="flex flex-col items-center gap-2 group w-[60px]"
              >
                <div className="w-[60px] h-[60px] rounded-2xl flex items-center justify-center shadow-sm transition-colors bg-sage-50 text-sage-primary group-hover:bg-sage-100">
                  <Sparkles size={24} />
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[13px] font-medium text-sage-dark flex items-center gap-1">
                    生成日记
                  </span>
                </div>
              </button>
            </div>
            
            <div className="max-w-md mx-auto mt-6 space-y-4">

              <button
                onClick={() => setShowActionSheet(false)}
                className="w-full py-4 text-[15px] font-medium text-sage-muted hover:text-sage-dark transition-colors"
              >
                取消
              </button>
            </div>
    </ActionSheet>
  );
}
