'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { CommunityPost, PostSummary } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { MessageSquare, Loader2, Wand2, BrainCircuit, Trash2 } from 'lucide-react';
import { getPostSummary, getTranslation } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { LanguageSelector } from '@/components/language-selector';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface PostCardProps {
  post: CommunityPost;
  onDelete: (postId: number) => void;
}

const CURRENT_USER = 'Agri-User';

export default function PostCard({ post, onDelete }: PostCardProps) {
  const [summary, setSummary] = useState<PostSummary | null>(null);
  const [originalSummary, setOriginalSummary] = useState<PostSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [translating, setTranslating] = useState(false);
  const { toast } = useToast();

  const handleAmplify = async () => {
    setLoading(true);
    setSummary(null);
    setOriginalSummary(null);
    try {
      const result = await getPostSummary({
        post: post.content,
        comments: post.comments.map((c) => c.comment),
      });
      setSummary(result);
      setOriginalSummary(result);
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Failed to generate summary.' });
    } finally {
      setLoading(false);
    }
  };

  const handleTranslate = async (language: string) => {
    if (!originalSummary) return;

    if (language === 'English') {
      setSummary(originalSummary);
      return;
    }

    setTranslating(true);
    try {
      const translationResult = await getTranslation({
        title: 'Community Summary',
        summary: originalSummary.summary,
        recommendations: '',
        targetLanguage: language,
      });

      setSummary({
        summary: translationResult.summary,
      });
    } catch (error) {
      console.error('Translation failed', error);
      toast({
        variant: 'destructive',
        title: 'Translation Failed',
        description: 'Could not translate the summary.',
      });
    } finally {
      setTranslating(false);
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-start gap-4">
        <Avatar>
          <AvatarImage src={post.avatar} alt={post.author} />
          <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <p className="font-semibold">{post.author}</p>
          <p className="text-sm text-muted-foreground">{post.time}</p>
        </div>
        
        {post.author === CURRENT_USER && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                    <Trash2 className="w-4 h-4" />
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your post.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => onDelete(post.id)} className="bg-destructive hover:bg-destructive/90">
                        Delete
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="whitespace-pre-line">{post.content}</p>
        {post.image && (
          <div className="rounded-lg overflow-hidden border">
            <Image
              src={post.image}
              alt="Post image"
              width={800}
              height={600}
              className="w-full h-auto object-cover"
              data-ai-hint={post.imageHint}
            />
          </div>
        )}
      </CardContent>
      <CardFooter className="flex-col items-start gap-4">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MessageSquare className="w-4 h-4" />
            <span>{post.comments.length} comments</span>
          </div>
          <Button variant="outline" size="sm" onClick={handleAmplify} disabled={loading}>
            {loading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Amplify with AI
          </Button>
        </div>
        
        <Separator />
        
        <div className="w-full space-y-4">
          {post.comments.map((comment, index) => (
            <div key={index} className="flex items-start gap-3">
              <Avatar className="w-8 h-8">
                <AvatarImage src={comment.avatar} alt={comment.author} />
                <AvatarFallback>{comment.author.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="text-sm bg-muted rounded-lg p-2 w-full">
                <span className="font-semibold">{comment.author}</span>
                <p>{comment.comment}</p>
              </div>
            </div>
          ))}
        </div>

        {loading && (
            <div className="w-full text-center p-4">
                <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                <p className="mt-2 text-sm text-muted-foreground">AI is summarizing the wisdom...</p>
            </div>
        )}

        {summary && (
          <div className="w-full pt-4">
            <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                    <CardTitle className="font-headline text-lg flex items-center gap-2">
                        <BrainCircuit className="w-5 h-5 text-primary" />
                        AI-Curated Summary
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {translating ? (
                        <div className="flex items-center justify-center h-24">
                            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                        </div>
                    ) : (
                        <p className="text-sm text-primary-foreground/90">{summary.summary}</p>
                    )}
                </CardContent>
                <CardFooter className="bg-muted/50 p-2 flex items-center justify-end gap-2">
                    <LanguageSelector onTranslate={handleTranslate} disabled={translating} />
                </CardFooter>
            </Card>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
