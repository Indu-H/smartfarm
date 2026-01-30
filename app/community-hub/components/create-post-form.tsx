'use client';

import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Send, User, Upload, X } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import type { CommunityPost } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';

const formSchema = z.object({
  content: z.string().min(10, 'Post must be at least 10 characters long.').max(500, 'Post cannot exceed 500 characters.'),
});

interface CreatePostFormProps {
  onNewPost: (post: CommunityPost) => void;
}

export default function CreatePostForm({ onNewPost }: CreatePostFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const userAvatar = PlaceHolderImages.find(img => img.id === 'userAvatar');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: '',
    },
  });

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
        toast({
          variant: 'destructive',
          title: 'Image too large',
          description: 'Please select an image smaller than 4MB.',
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    setSubmitting(true);
    
    const newPost: CommunityPost = {
      id: Date.now(),
      author: 'Agri-User',
      avatar: userAvatar?.imageUrl || 'https://picsum.photos/seed/au/100/100',
      time: 'Just now',
      content: values.content,
      image: imagePreview || undefined,
      imageHint: imagePreview ? 'custom upload' : undefined,
      comments: [],
    };
    
    setTimeout(() => {
        onNewPost(newPost);
        form.reset();
        setImagePreview(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        setSubmitting(false);
    }, 500);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-xl">Create a Post</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="flex items-start gap-4">
              <Avatar className="h-10 w-10 border">
                 {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt="User Avatar" />}
                <AvatarFallback>
                  <User />
                </AvatarFallback>
              </Avatar>
              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Textarea
                        placeholder="Share your thoughts, questions, or updates with the community..."
                        className="min-h-24"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
             {imagePreview && (
              <div className="relative ml-14">
                <Image
                  src={imagePreview}
                  alt="Image preview"
                  width={200}
                  height={150}
                  className="rounded-lg object-cover"
                />
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-1 right-1 h-6 w-6"
                  onClick={() => {
                    setImagePreview(null)
                    if (fileInputRef.current) {
                        fileInputRef.current.value = '';
                    }
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
            <div className="flex justify-between items-center">
                <div>
                     <Input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageChange}
                    />
                    <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                        <Upload className="mr-2 h-4 w-4" />
                        Add Image
                    </Button>
                </div>
              <Button type="submit" disabled={submitting}>
                {submitting ? 'Posting...' : 'Post'}
                <Send className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
