import ChatInterface from './components/chat-interface';

export default function FarmAssistantPage() {
  return (
    <div className="h-full flex flex-col">
       <div className="mb-8">
        <h1 className="font-headline text-3xl md:text-4xl text-primary">
          AI Farm Assistant
        </h1>
        <p className="text-muted-foreground mt-2">
          Your personal farming expert. Ask me anything about crops, pests, or techniques.
        </p>
      </div>
      <ChatInterface />
    </div>
  );
}
