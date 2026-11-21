
import { useState, useEffect, useRef } from "react";
import type { KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import {
  MessageCircle,
  X,
  Send,
  ArrowUpRight
} from "lucide-react";

import "./chatbot.scss";

type ChatPost = {
  _id: string;
  title: string;
  short_description?: string;
  image?: string;
  category: "food" | "travel" | "relax";
};

type Message = {
  id: number;
  text: string;
  sender: "user" | "bot";
  posts?: ChatPost[];
};

type ChatBotProps = {
  chatBlocked: boolean;
  onBlocked: () => void;
};

type ChatResponse = {
  violation?: boolean;
  violationCount?: number;
  blocked?: boolean;
  message?: string | null;
  result?: string | null;
  posts?: ChatPost[];
};

const ChatBot = ({
  chatBlocked,
  onBlocked
}: ChatBotProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Բարև 👋 Ինչո՞վ կարող եմ օգնել քեզ։",
      sender: "bot"
    }
  ]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "end"
      });
    }
  }, [messages, loading, isOpen]);

  const addBotMessage = (
    text: string,
    posts: ChatPost[] = []
  ) => {
    setMessages(prev => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        text,
        sender: "bot",
        posts
      }
    ]);
  };

  const sendMessage = async () => {
    if (!message.trim() || loading || chatBlocked) {
      return;
    }

    const currentMessage = message.trim();

    setMessages(prev => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        text: currentMessage,
        sender: "user"
      }
    ]);

    setMessage("");
    setLoading(true);

    try {
      const token = localStorage.getItem("accessToken");

      const response = await fetch(
        "http://localhost:3000/ai/check",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token
              ? {
                  Authorization: `Bearer ${token}`
                }
              : {})
          },
          body: JSON.stringify({
            message: currentMessage
          })
        }
      );

      const data: ChatResponse = await response.json();

      console.log("CHAT RESPONSE:", data);

      if (data.blocked === true) {
        onBlocked();
        setMessage("");

        addBotMessage(
          data.message || "Դուք արգելափակված եք։"
        );

        return;
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Server error"
        );
      }

      if (data.violation === true) {
        addBotMessage(
          data.message ||
          "Խնդրում ենք պահպանել հաղորդակցման կանոնները։"
        );

        return;
      }

      addBotMessage(
        data.result || "Պատասխան չի ստացվել։",
        Array.isArray(data.posts) ? data.posts : []
      );
    } catch (error) {
      console.error("CHAT ERROR:", error);

      addBotMessage(
        error instanceof Error
          ? error.message
          : "Տեղի ունեցավ սխալ։"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (
    evt: KeyboardEvent<HTMLInputElement>
  ) => {
    if (evt.key === "Enter") {
      void sendMessage();
    }
  };

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          className="chat-button"
          onClick={() => setIsOpen(true)}
          aria-label="Open chatbot"
        >
          <MessageCircle size={26} />
        </button>
      )}

      {isOpen && (
        <div className="chatbot">
          <div className="chatbot__header">
            <div className="chatbot__info">
              <div className="chatbot__avatar">
                🤖
              </div>

              <div>
                <h3>Travel Assistant</h3>
                <span>
                  {chatBlocked ? "Blocked" : "Online"}
                </span>
              </div>
            </div>

            <button
              type="button"
              className="chatbot__close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              <X size={20} />
            </button>
          </div>

          <div className="chatbot__messages">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`message message--${msg.sender}`}
              >
                <div className="message__bubble">
                  <p className="message__text">
                    {msg.text}
                  </p>

                  {msg.sender === "bot" &&
                    msg.posts &&
                    msg.posts.length > 0 && (
                      <div className="chat-posts">
                        {msg.posts.map(post => (
                          <Link
                            key={`${post.category}-${post._id}`}
                            to={`/${post.category}/${post._id}`}
                            className="chat-post-card"
                            onClick={() => setIsOpen(false)}
                          >
                            {post.image && (
                              <img
                                src={post.image}
                                alt={post.title}
                                className="chat-post-card__image"
                                loading="lazy"
                              />
                            )}

                            <div className="chat-post-card__content">
                              <span className="chat-post-card__category">
                                {post.category}
                              </span>

                              <h4>{post.title}</h4>

                              {post.short_description && (
                                <p>
                                  {post.short_description}
                                </p>
                              )}
                            </div>

                            <ArrowUpRight
                              size={18}
                              className="chat-post-card__arrow"
                            />
                          </Link>
                        ))}
                      </div>
                    )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="message message--bot">
                <div className="message__bubble">
                  Մտածում եմ...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot__input">
            <input
              type="text"
              placeholder={
                chatBlocked
                  ? "Դուք արգելափակված եք"
                  : "Գրեք հաղորդագրություն..."
              }
              value={message}
              onChange={evt =>
                setMessage(evt.target.value)
              }
              onKeyDown={handleKeyDown}
              disabled={chatBlocked || loading}
            />

            <button
              type="button"
              onClick={() => void sendMessage()}
              disabled={
                chatBlocked ||
                loading ||
                !message.trim()
              }
              aria-label="Send message"
            >
              <Send size={19} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
