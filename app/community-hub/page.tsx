'use client';

import { useState } from 'react';
import { communityPosts as initialPosts } from '@/lib/data';
import PostCard from './components/post-card';
import CreatePostForm from './components/create-post-form';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Globe, MapPin } from 'lucide-react';
import type { CommunityPost } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export default function CommunityHubPage() {
  const [posts, setPosts] = useState<CommunityPost[]>(initialPosts);
  const { toast } = useToast();

  const handleNewPost = (post: CommunityPost) => {
    setPosts([post, ...posts]);
    toast({ title: 'Post created!', description: 'Your post has been added to the hub.' });
  };
  
  const handleDeletePost = (postId: number) => {
    setPosts(posts.filter(p => p.id !== postId));
    toast({ title: 'Post deleted.', variant: 'destructive'});
  };

  const handlePlaceholderClick = () => {
    toast({
      title: 'Feature Coming Soon!',
      description: 'The ability to connect with farmers is under development.',
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl md:text-4xl text-primary">
          Community Hub
        </h1>
        <p className="text-muted-foreground mt-2">
          Share knowledge, ask questions, and connect with fellow farmers.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <CreatePostForm onNewPost={handleNewPost} />
          <Separator />
          {posts.map((post) => (
            <PostCard key={post.id} post={post} onDelete={handleDeletePost} />
          ))}
        </div>
        <div className="space-y-4 md:sticky md:top-24 h-fit">
            <h3 className="font-headline text-lg text-primary">Connect with Farmers</h3>
            <Button variant="outline" className="w-full justify-start" onClick={handlePlaceholderClick}>
                <Globe className="mr-2 h-4 w-4" /> Find Farmers Globally
            </Button>
             <Button variant="outline" className="w-full justify-start" onClick={handlePlaceholderClick}>
                <MapPin className="mr-2 h-4 w-4" /> Filter Posts by Region
            </Button>
        </div>
      </div>
    </div>
  );
}
